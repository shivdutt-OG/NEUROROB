const express = require('express');
const { body, param, validationResult } = require('express-validator');
const multer = require('multer');
const { v4: uuidv4 } = require('uuid');
const supabase = require('../../config/supabase.js');
const verifyToken = require('../../middleware/auth.js');
const adminOnly = require('../../middleware/adminOnly.js');
const { logAdminAction } = require('../../utils/adminLogger.js');

const router = express.Router();

const normalizeProductPayload = (payload = {}) => {
  const basePrice = Number(payload.price_without_gst ?? payload.price ?? 0);
  const gstPercentage = Number(payload.gst_percentage ?? 0);
  const safeBasePrice = Number.isFinite(basePrice) && basePrice >= 0 ? basePrice : 0;
  const safeGstPercentage = Number.isFinite(gstPercentage) && gstPercentage >= 0 ? gstPercentage : 0;

  return {
    ...payload,
    price: safeBasePrice,
    price_without_gst: safeBasePrice,
    gst_percentage: safeGstPercentage,
  };
};

router.use(verifyToken, adminOnly);

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB overall safeguard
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
  const fileName = `${uuidv4()}.${ext}`;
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

const processFiles = async (req, res, payload) => {
  const mainImageFile = req.files?.find(f => f.fieldname === 'image');
  const partImageFiles = req.files?.filter(f => f.fieldname.startsWith('part_image_')) || [];

  // Validate sizes
  if (mainImageFile && mainImageFile.size > 550 * 1024) {
    throw new Error('Main image size must be less than 550KB');
  }
  for (const file of partImageFiles) {
    if (file.size > 250 * 1024) {
      throw new Error(`Part image size must be less than 250KB (${file.originalname})`);
    }
  }

  // Upload main image
  if (mainImageFile) {
    payload.image_url = await uploadImageToSupabase(mainImageFile);
  }

  // Upload part images
  for (const file of partImageFiles) {
    const partId = file.fieldname.replace('part_image_', '');
    const uploadedUrl = await uploadImageToSupabase(file);
    // Find the part and update its image_url
    const part = payload.included_parts?.find(p => p.id === partId);
    if (part) {
      part.image_url = uploadedUrl;
    }
  }
};

const normalizeProductPricingResponse = (product) => {
  if (!product) return product;

  const basePrice = Number(product.price_without_gst ?? product.price ?? 0);
  const gstPercentage = Number(product.gst_percentage ?? 0);
  const priceWithGst = basePrice + (basePrice * gstPercentage) / 100;

  return {
    ...product,
    price_without_gst: Number.isFinite(basePrice) && basePrice >= 0 ? basePrice : 0,
    gst_percentage: Number.isFinite(gstPercentage) && gstPercentage >= 0 ? gstPercentage : 0,
    price_with_gst: Number.isFinite(priceWithGst) && priceWithGst >= 0 ? priceWithGst : 0,
  };
};

router.get('/', async (req, res) => {
  try {
    const { data: products, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
    if (error) throw error;
    res.json((products || []).map(normalizeProductPricingResponse));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

router.post('/', 
  upload.any(),
  [
    body('name').notEmpty(),
    body('price').optional().isFloat({ min: 0 }),
    body('price_without_gst').optional().isFloat({ min: 0 }),
    body('gst_percentage').optional().isFloat({ min: 0 }),
    body('stock').optional().isInt({ min: 0 }),
    body('category').optional().isString(),
    body('rating').optional().isNumeric(),
    body('image_url').optional().isString(),
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const payload = normalizeProductPayload({ ...req.body });
      if (req.body.included_parts) {
        try {
          payload.included_parts = JSON.parse(req.body.included_parts);
        } catch (e) {
          payload.included_parts = [];
        }
      }
      
      // Process file uploads
      await processFiles(req, res, payload);
      
      if (payload.is_active === undefined) payload.is_active = true;
      const { data, error } = await supabase.from('products').insert([payload]).select();
      if (error) throw error;
      
      await logAdminAction(req.user.id, 'CREATE_PRODUCT', data[0].id, { name: payload.name });

      res.status(201).json(data[0]);
    } catch (err) {
      console.error('Add product error:', err);
      res.status(400).json({ error: err.message || 'Failed to create product' });
    }
});

router.put('/:id', 
  upload.any(),
  [param('id').isUUID()],
  handleValidationErrors,
  async (req, res) => {
    try {
      const payload = normalizeProductPayload({ ...req.body });
      if (req.body.included_parts) {
        try {
          payload.included_parts = JSON.parse(req.body.included_parts);
        } catch (e) {
          payload.included_parts = [];
        }
      }
      
      // Process file uploads
      await processFiles(req, res, payload);
      
      const { data, error } = await supabase.from('products').update(payload).eq('id', req.params.id).select();
      if (error) throw error;
      
      await logAdminAction(req.user.id, 'UPDATE_PRODUCT', req.params.id, { updated_fields: Object.keys(req.body) });

      res.json(data[0]);
    } catch (err) {
      console.error('Update product error:', err);
      res.status(400).json({ error: err.message || 'Failed to update product' });
    }
});

router.delete('/:id', async (req, res) => {
  try {
    const { error } = await supabase.from('products').delete().eq('id', req.params.id);
    if (error) throw error;
    
    await logAdminAction(req.user.id, 'DELETE_PRODUCT', req.params.id);
    
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

module.exports = router;
