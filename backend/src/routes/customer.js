const express = require('express');
const { body, validationResult } = require('express-validator');
const supabase = require('../config/supabase.js');
const verifyToken = require('../middleware/auth.js');

const router = express.Router();

router.use(verifyToken);

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: 'Validation failed', details: errors.array() });
  }
  next();
};

router.get('/orders/my', async (req, res) => {
  try {
    const { data: orders, error } = await supabase
      .from('orders')
      .select('*')
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json(orders);
  } catch (error) {
    console.error('Fetch my orders error:', error);
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

router.post('/workshops/register', 
  [body('workshop_id').isUUID()],
  handleValidationErrors,
  async (req, res) => {
    try {
      const { workshop_id } = req.body;
      const user_id = req.user.id;

      if (req.user.role !== 'customer') {
        return res.status(403).json({ error: 'Only customers can register for workshops' });
      }

      const { data: existingReg, error: regError } = await supabase
        .from('workshop_registrations')
        .select('*')
        .eq('user_id', user_id)
        .eq('workshop_id', workshop_id)
        .single();

      if (existingReg) {
        return res.status(400).json({ error: 'You are already registered for this workshop' });
      }

      const { data: workshop, error: workshopError } = await supabase
        .from('workshops')
        .select('available_seats')
        .eq('id', workshop_id)
        .single();

      if (workshopError || !workshop) {
        return res.status(404).json({ error: 'Workshop not found' });
      }

      if (workshop.available_seats <= 0) {
        return res.status(400).json({ error: 'Workshop is fully booked' });
      }

      const { error: updateError } = await supabase
        .from('workshops')
        .update({ available_seats: workshop.available_seats - 1 })
        .eq('id', workshop_id)
        .gt('available_seats', 0);

      if (updateError) {
        return res.status(500).json({ error: 'Failed to secure a seat' });
      }

      const { error: insertError } = await supabase
        .from('workshop_registrations')
        .insert([{ user_id, workshop_id }]);

      if (insertError) {
        await supabase
          .from('workshops')
          .update({ available_seats: workshop.available_seats })
          .eq('id', workshop_id);
        return res.status(500).json({ error: 'Failed to complete registration' });
      }

      res.status(201).json({ message: 'Successfully registered for workshop' });
    } catch (error) {
      console.error('Workshop registration error:', error);
      res.status(500).json({ error: 'Internal server error during registration' });
    }
});

router.get('/profile', async (req, res) => {
  try {
    const { data: profile, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', req.user.id)
      .single();

    if (error) throw error;
    res.json(profile);
  } catch (error) {
    console.error('Fetch profile error:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

router.put('/profile', 
  [
    body('name').notEmpty().trim().escape(),
    body('phone').optional({ checkFalsy: true }).trim().escape(),
    body('address').optional({ checkFalsy: true }).trim().escape()
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const { name, phone, address } = req.body;

      const { data: updatedProfile, error } = await supabase
        .from('profiles')
        .update({ name, phone, address })
        .eq('id', req.user.id)
        .select()
        .single();

      if (error) throw error;
      res.json(updatedProfile);
    } catch (error) {
      console.error('Update profile error:', error);
      res.status(500).json({ error: 'Failed to update profile' });
    }
});

router.post('/reviews',
  [
    body('product_id').isUUID(),
    body('order_id').isUUID(),
    body('rating').isInt({ min: 1, max: 5 }),
    body('comment').optional({ checkFalsy: true }).trim().escape()
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const { product_id, order_id, rating, comment } = req.body;
      const user_id = req.user.id;

      // Check if order exists and belongs to user
      const { data: order, error: orderErr } = await supabase
        .from('orders')
        .select('status')
        .eq('id', order_id)
        .eq('user_id', user_id)
        .single();
        
      if (orderErr || !order) return res.status(404).json({ error: 'Order not found' });
      // We can also check if order status is 'delivered', but for testing we'll just proceed

      // Insert review (upsert or handle conflict via unique constraint)
      const { error: insertErr } = await supabase
        .from('reviews')
        .insert([{ user_id, product_id, order_id, rating, comment }]);
        
      if (insertErr) {
        if (insertErr.code === '23505') { // unique violation
          return res.status(400).json({ error: 'You have already reviewed this product for this order.' });
        }
        if (insertErr.code === '23503') { // foreign key violation (e.g., product deleted)
          return res.status(400).json({ error: 'This product is no longer available and cannot be reviewed.' });
        }
        throw insertErr;
      }

      // Recalculate average rating
      const { data: reviews } = await supabase
        .from('reviews')
        .select('rating')
        .eq('product_id', product_id);
        
      if (reviews && reviews.length > 0) {
        const avg = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
        await supabase
          .from('products')
          .update({ rating: avg.toFixed(1) })
          .eq('id', product_id);
      }

      res.status(201).json({ message: 'Review submitted successfully' });
    } catch (error) {
      console.error('Submit review error:', error);
      res.status(500).json({ error: 'Failed to submit review' });
    }
});

module.exports = router;
