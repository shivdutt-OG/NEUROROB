const express = require('express');
const { param, body, validationResult } = require('express-validator');
const supabase = require('../../config/supabase.js');
const verifyToken = require('../../middleware/auth.js');
const adminOnly = require('../../middleware/adminOnly.js');

const router = express.Router();

// Protect all routes with auth and admin middlewares
router.use(verifyToken, adminOnly);

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: 'Validation failed', details: errors.array() });
  }
  next();
};

// GET all contact requests
router.get('/', async (req, res) => {
  try {
    const { data: requests, error } = await supabase
      .from('contact_requests')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(requests);
  } catch (err) {
    console.error('Fetch contact requests error:', err);
    res.status(500).json({ error: 'Failed to fetch contact requests' });
  }
});

// PUT update read status
router.put('/:id/read', 
  [
    param('id').isUUID(),
    body('is_read').isBoolean()
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const { is_read } = req.body;
      const { data, error } = await supabase
        .from('contact_requests')
        .update({ is_read })
        .eq('id', req.params.id)
        .select();

      if (error) throw error;
      res.json(data[0]);
    } catch (err) {
      console.error('Update contact request error:', err);
      res.status(500).json({ error: 'Failed to update contact request' });
    }
});

// DELETE contact request
router.delete('/:id',
  [param('id').isUUID()],
  handleValidationErrors,
  async (req, res) => {
    try {
      const { error } = await supabase
        .from('contact_requests')
        .delete()
        .eq('id', req.params.id);

      if (error) throw error;
      res.json({ message: 'Request deleted successfully' });
    } catch (err) {
      console.error('Delete contact request error:', err);
      res.status(500).json({ error: 'Failed to delete contact request' });
    }
});

module.exports = router;
