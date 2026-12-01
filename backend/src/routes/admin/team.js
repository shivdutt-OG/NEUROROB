const express = require('express');
const { body, param, validationResult } = require('express-validator');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const supabase = require('../../config/supabase.js');
const verifyToken = require('../../middleware/auth.js');
const adminOnly = require('../../middleware/adminOnly.js');
const { logAdminAction } = require('../../utils/adminLogger.js');

const router = express.Router();

router.use(verifyToken, adminOnly);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 500 * 1024 }, // 500 KB limit for team photos
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'image/png' || file.mimetype === 'image/jpeg' || file.mimetype === 'image/jpg') {
      cb(null, true);
    } else {
      cb(new Error('Only PNG and JPEG images are allowed'));
    }
  }
});

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: 'Validation failed', details: errors.array() });
  }
  next();
};

const uploadImageToSupabase = async (file) => {
  if (!file) return null;
  const ext = file.mimetype === 'image/png' ? 'png' : 'jpg';
  const fileName = `team_${uuidv4()}.${ext}`;
  const { data, error } = await supabase.storage
    .from('product-images')
    .upload(fileName, file.buffer, {
      contentType: file.mimetype,
      upsert: false
    });
    
  if (error) throw error;
  
  const { data: { publicUrl } } = supabase.storage
    .from('product-images')
    .getPublicUrl(fileName);
    
  return publicUrl;
};

router.get('/', async (req, res) => {
  try {
    const { data: team, error } = await supabase.from('team_members').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    res.json(team);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch team members' });
  }
});

router.post('/', 
  upload.single('photo'),
  [
    body('name').notEmpty(),
    body('description').optional().isString(),
    body('linkedin_url').optional().isString(),
    body('email').optional().isEmail(),
    body('position').optional().isString(),
    body('category').isIn(['core', 'team']),
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const payload = { 
        name: req.body.name,
        description: req.body.description,
        linkedin_url: req.body.linkedin_url,
        email: req.body.email,
        position: req.body.position,
        category: req.body.category
      };
      
      if (req.file) {
        payload.photo_url = await uploadImageToSupabase(req.file);
      } else if (req.body.photo_url) {
        payload.photo_url = req.body.photo_url;
      }
      
      const { data, error } = await supabase.from('team_members').insert([payload]).select();
      if (error) throw error;
      
      await logAdminAction(req.user.id, 'CREATE_TEAM_MEMBER', data[0].id, { name: payload.name });

      res.status(201).json(data[0]);
    } catch (err) {
      console.error('Add team member error:', err);
      res.status(400).json({ error: err.message || 'Failed to create team member' });
    }
});

router.put('/:id', 
  upload.single('photo'),
  [
    param('id').isUUID(),
    body('category').optional().isIn(['core', 'team']),
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const payload = { ...req.body };
      
      if (req.file) {
        payload.photo_url = await uploadImageToSupabase(req.file);
      }
      
      const { data, error } = await supabase.from('team_members').update(payload).eq('id', req.params.id).select();
      if (error) throw error;
      
      await logAdminAction(req.user.id, 'UPDATE_TEAM_MEMBER', req.params.id, { updated_fields: Object.keys(req.body) });

      res.json(data[0]);
    } catch (err) {
      console.error('Update team member error:', err);
      res.status(400).json({ error: err.message || 'Failed to update team member' });
    }
});

router.delete('/:id', async (req, res) => {
  try {
    const { error } = await supabase.from('team_members').delete().eq('id', req.params.id);
    if (error) throw error;
    
    await logAdminAction(req.user.id, 'DELETE_TEAM_MEMBER', req.params.id);
    
    res.json({ message: 'Team member deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete team member' });
  }
});

module.exports = router;
