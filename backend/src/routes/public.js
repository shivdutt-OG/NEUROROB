const express = require('express');
const supabase = require('../config/supabase.js');

const router = express.Router();

const normalizeProductPricing = (product) => {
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

router.get('/products', async (req, res) => {
  try {
    const { data: products, error } = await supabase
      .from('products')
      .select('*, stock')
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json((products || []).map(normalizeProductPricing));
  } catch (error) {
    console.error('Fetch products error:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

router.get('/products/:id', async (req, res) => {
  try {
    const { data: product, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) throw error;
    if (!product) return res.status(404).json({ error: 'Product not found' });

    res.json(normalizeProductPricing(product));
  } catch (error) {
    console.error('Fetch single product error:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

router.get('/workshops', async (req, res) => {
  try {
    const { data: workshops, error } = await supabase
      .from('workshops')
      .select('*')
      .eq('is_active', true)
      .order('date', { ascending: true });

    if (error) throw error;
    res.json(workshops);
  } catch (error) {
    console.error('Fetch workshops error:', error);
    res.status(500).json({ error: 'Failed to fetch workshops' });
  }
});

router.get('/workshops/:id', async (req, res) => {
  try {
    const { data: workshop, error } = await supabase
      .from('workshops')
      .select('*')
      .eq('id', req.params.id)
      .single();

    if (error) throw error;
    if (!workshop) return res.status(404).json({ error: 'Workshop not found' });

    res.json(workshop);
  } catch (error) {
    console.error('Fetch single workshop error:', error);
    res.status(500).json({ error: 'Failed to fetch workshop' });
  }
});

router.get('/team', async (req, res) => {
  try {
    const { data: team, error } = await supabase
      .from('team_members')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) throw error;
    res.json(team);
  } catch (error) {
    console.error('Fetch team error:', error);
    res.status(500).json({ error: 'Failed to fetch team members' });
  }
});

router.post('/contact-requests', async (req, res) => {
  try {
    const { name, email, mobile, message } = req.body;
    
    // Check if the user is authenticated and restrict non-customers
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const { data: { user } } = await supabase.auth.getUser(token);
      if (user) {
        const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).single();
        if (profile && profile.role !== 'customer') {
          return res.status(403).json({ error: 'Administrators cannot submit contact requests' });
        }
      }
    }

    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Name, email and message are required' });
    }

    const { data, error } = await supabase
      .from('contact_requests')
      .insert([{ name, email, mobile, message }])
      .select();

    if (error) throw error;
    
    res.status(201).json(data[0]);
  } catch (error) {
    console.error('Submit contact request error:', error);
    res.status(500).json({ error: 'Failed to submit contact request' });
  }
});

module.exports = router;
