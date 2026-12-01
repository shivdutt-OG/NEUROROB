const express = require('express');
const { body, param, validationResult } = require('express-validator');
const supabase = require('../../config/supabase.js');
const verifyToken = require('../../middleware/auth.js');
const adminOnly = require('../../middleware/adminOnly.js');
const { logAdminAction } = require('../../utils/adminLogger.js');

const router = express.Router();

router.use(verifyToken, adminOnly);

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: 'Validation failed', details: errors.array() });
  }
  next();
};

router.get('/', async (req, res) => {
  try {
    const { data: workshops, error } = await supabase.from('workshops').select('*').order('date', { ascending: false });
    if (error) throw error;
    res.json(workshops);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch workshops' });
  }
});

router.post('/', 
  [
    body('title').notEmpty(),
    body('date').optional().isDate(),
    body('max_seats').optional().isInt(),
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const newWorkshop = { ...req.body };
      if (!newWorkshop.available_seats && newWorkshop.max_seats) {
        newWorkshop.available_seats = newWorkshop.max_seats;
      }
      const { data, error } = await supabase.from('workshops').insert([newWorkshop]).select();
      if (error) throw error;
      
      await logAdminAction(req.user.id, 'CREATE_WORKSHOP', data[0].id, { title: newWorkshop.title });
      
      res.status(201).json(data[0]);
    } catch (err) {
      res.status(500).json({ error: 'Failed to create workshop' });
    }
});

router.put('/:id', 
  [param('id').isUUID()],
  handleValidationErrors,
  async (req, res) => {
    try {
      const { data, error } = await supabase.from('workshops').update(req.body).eq('id', req.params.id).select();
      if (error) throw error;
      
      await logAdminAction(req.user.id, 'UPDATE_WORKSHOP', req.params.id, { updated_fields: Object.keys(req.body) });
      
      res.json(data[0]);
    } catch (err) {
      res.status(500).json({ error: 'Failed to update workshop' });
    }
});

router.delete('/:id', async (req, res) => {
  try {
    // Manually delete dependent records to bypass foreign key constraint errors
    await supabase.from('workshop_registrations').delete().eq('workshop_id', req.params.id);

    const { error } = await supabase.from('workshops').delete().eq('id', req.params.id);
    if (error) throw error;
    
    await logAdminAction(req.user.id, 'DELETE_WORKSHOP', req.params.id);
    
    res.json({ message: 'Workshop deleted' });
  } catch (err) {
    console.error('Delete workshop error:', err);
    res.status(500).json({ error: 'Failed to delete workshop' });
  }
});

router.put('/registrations/:id', 
  [param('id').isUUID()],
  handleValidationErrors,
  async (req, res) => {
    try {
      const { status } = req.body;
      const { data, error } = await supabase.from('workshop_registrations').update({ status }).eq('id', req.params.id).select();
      if (error) throw error;
      
      await logAdminAction(req.user.id, 'UPDATE_WORKSHOP_REGISTRATION', req.params.id, { new_status: status });
      
      res.json(data[0]);
    } catch (err) {
      res.status(500).json({ error: 'Failed to update registration' });
    }
});

module.exports = router;
