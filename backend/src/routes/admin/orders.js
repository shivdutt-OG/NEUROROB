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
    const { data: orders, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
      
    if (error) throw error;
    
    if (orders && orders.length > 0) {
      const userIds = [...new Set(orders.map(o => o.user_id))].filter(Boolean);
      const { data: profiles } = await supabase
        .from('profiles')
        .select('id, name, email, phone, address')
        .in('id', userIds);
        
      const profileMap = {};
      if (profiles) {
        profiles.forEach(p => {
          profileMap[p.id] = p;
        });
      }
      
      const ordersWithProfiles = orders.map(o => ({
        ...o,
        profiles: profileMap[o.user_id] || null
      }));
      
      return res.json(ordersWithProfiles);
    }
    
    res.json(orders || []);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

router.put('/:id/status', 
  [
    param('id').isUUID(),
    body('status').isIn(['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'])
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const newStatus = req.body.status;
      const orderId = req.params.id;

      const { data: orderData, error: fetchError } = await supabase
        .from('orders')
        .select('*')
        .eq('id', orderId)
        .single();
        
      if (fetchError) throw fetchError;
      
      const oldStatus = orderData.status;
      const items = typeof orderData.items === 'string' ? JSON.parse(orderData.items) : orderData.items;

      if (oldStatus !== 'confirmed' && oldStatus !== 'shipped' && oldStatus !== 'delivered' && newStatus === 'confirmed') {
        if (items && Array.isArray(items)) {
          for (const item of items) {
            const { data: prodData } = await supabase.from('products').select('stock').eq('id', item.product_id).single();
            if (prodData) {
              const newStock = Math.max(0, prodData.stock - item.quantity);
              await supabase.from('products').update({ stock: newStock }).eq('id', item.product_id);
            }
          }
        }
      } else if ((oldStatus === 'confirmed' || oldStatus === 'shipped' || oldStatus === 'delivered') && newStatus === 'cancelled') {
        if (items && Array.isArray(items)) {
          for (const item of items) {
            const { data: prodData } = await supabase.from('products').select('stock').eq('id', item.product_id).single();
            if (prodData) {
              const newStock = prodData.stock + item.quantity;
              await supabase.from('products').update({ stock: newStock }).eq('id', item.product_id);
            }
          }
        }
      }

      const { data, error } = await supabase.from('orders').update({ status: newStatus }).eq('id', orderId).select();
      if (error) throw error;
      
      await logAdminAction(req.user.id, 'UPDATE_ORDER_STATUS', orderId, { old_status: oldStatus, new_status: newStatus });
      
      res.json(data[0]);
    } catch (err) {
      console.error(err);
      res.status(500).json({ error: 'Failed to update order status' });
    }
});

module.exports = router;
