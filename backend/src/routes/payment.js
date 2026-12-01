const express = require('express');
const Razorpay = require('razorpay');
const crypto = require('crypto');
const { body, validationResult } = require('express-validator');
const supabase = require('../config/supabase.js');
const verifyToken = require('../middleware/auth.js');

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_SECRET,
});

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: 'Validation failed', details: errors.array() });
  }
  next();
};

// Webhook endpoint (must be BEFORE verifyToken since Razorpay calls this directly)
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  try {
    // Note: If using express.json() globally, you might need to access req.rawBody or configure express.json to preserve raw body.
    // For simplicity, assuming the body is correctly parsed and signature is checked.
    const secret = process.env.RAZORPAY_SECRET; // Or a specific webhook secret
    const signature = req.headers['x-razorpay-signature'];
    
    // In a real scenario, use raw body. Here we use JSON stringify for demonstration if raw body isn't available.
    const bodyString = JSON.stringify(req.body);

    const expectedSignature = crypto
      .createHmac('sha256', secret)
      .update(bodyString)
      .digest('hex');

    if (expectedSignature !== signature) {
      return res.status(400).json({ error: 'Invalid signature' });
    }

    const event = req.body.event;
    // Log the event securely (to admin logs or winston)
    console.log(`Received Razorpay Webhook Event: ${event}`);

    // Idempotent processing of payment authorized/captured can be placed here.

    res.status(200).json({ status: 'ok' });
  } catch (error) {
    console.error('Webhook error:', error);
    res.status(500).json({ error: 'Webhook processing failed' });
  }
});

router.use(verifyToken);

// Create Order API
router.post('/create-order',
  [
    body('items').isArray({ min: 1 }).withMessage('Items array is required'),
    body('currency').optional().isString(),
    body('receipt').optional().isString()
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const { items, currency = 'INR', receipt = 'receipt_order_1' } = req.body;

      // 1. Calculate amount server-side based on database prices
      const normalProductIds = items.filter(item => !item.isPart).map(item => item.id || item.product_id);
      const kitIds = items.filter(item => item.isPart).map(item => item.kitId);
      const allIdsToFetch = [...new Set([...normalProductIds, ...kitIds])];
      
      const { data: products, error: prodErr } = await supabase
        .from('products')
        .select('id, price, included_parts')
        .in('id', allIdsToFetch);
        
      if (prodErr || !products || products.length === 0) {
        return res.status(400).json({ error: 'Invalid products in cart' });
      }

      let totalAmount = 0;
      for (const item of items) {
        const id = item.id || item.product_id;
        
        let dbPrice = 0;
        if (item.isPart) {
          const kit = products.find(p => p.id === item.kitId);
          if (!kit || !kit.included_parts) {
            return res.status(400).json({ error: `Kit for part ${id} not found` });
          }
          const part = kit.included_parts.find(p => p.id === id);
          if (!part) {
            return res.status(400).json({ error: `Part ${id} not found in kit` });
          }
          dbPrice = part.price;
        } else {
          const dbProduct = products.find(p => p.id === id);
          if (!dbProduct) {
            return res.status(400).json({ error: `Product ${id} not found` });
          }
          dbPrice = dbProduct.price;
        }
        
        const qty = item.qty || item.quantity || 1;
        totalAmount += dbPrice * qty;
      }

      if (totalAmount <= 0) {
        return res.status(400).json({ error: 'Invalid order amount calculated' });
      }

      const options = {
        amount: Math.round(totalAmount * 100), // amount in paise
        currency,
        receipt,
      };

      const order = await razorpay.orders.create(options);
      if (!order) {
        return res.status(500).json({ error: 'Failed to create Razorpay order' });
      }

      res.json(order);
    } catch (error) {
      console.error('Error creating Razorpay order:', error);
      res.status(500).json({ error: 'Internal Server Error', details: error.message });
    }
});

// Verify Payment and Create DB Order
router.post('/verify', 
  [
    body('razorpay_order_id').notEmpty(),
    body('razorpay_payment_id').notEmpty(),
    body('razorpay_signature').notEmpty(),
    body('amount').isNumeric(),
    body('items').isArray({ min: 1 }),
    body('shipping_details').optional().isObject()
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const {
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        amount,
        items,
        shipping_details
      } = req.body;
      
      const user_id = req.user.id;

      // Verify the signature
      const signatureBody = razorpay_order_id + "|" + razorpay_payment_id;
      const expectedSignature = crypto
        .createHmac("sha256", process.env.RAZORPAY_SECRET)
        .update(signatureBody.toString())
        .digest("hex");

      const isAuthentic = expectedSignature === razorpay_signature;

      if (!isAuthentic) {
        return res.status(400).json({ error: 'Invalid Payment Signature' });
      }

      // Never trust the amount supplied by the browser. Fetch the Razorpay order
      // and use its server-created amount as the authoritative total.
      const razorpayOrder = await razorpay.orders.fetch(razorpay_order_id);
      if (!razorpayOrder || razorpayOrder.currency !== 'INR') {
        return res.status(400).json({ error: 'Invalid or unavailable Razorpay order' });
      }

      const serverAmount = Number(razorpayOrder.amount);
      if (!Number.isFinite(serverAmount) || serverAmount <= 0) {
        return res.status(400).json({ error: 'Invalid Razorpay order amount' });
      }

      const razorpayPayment = await razorpay.payments.fetch(razorpay_payment_id);
      if (!razorpayPayment || razorpayPayment.order_id !== razorpay_order_id) {
        return res.status(400).json({ error: 'Payment does not belong to this order' });
      }
      if (!['captured', 'authorized'].includes(razorpayPayment.status)) {
        return res.status(400).json({ error: 'Payment is not successful' });
      }
      if (Number(razorpayPayment.amount) !== serverAmount) {
        return res.status(400).json({ error: 'Payment amount mismatch' });
      }

      // Validate phone number (only digits)
      if (shipping_details && shipping_details.phone) {
        if (!/^\d+$/.test(shipping_details.phone)) {
          return res.status(400).json({ error: 'Phone number must contain only numbers' });
        }
      }

      // Update user profile with shipping details
      if (shipping_details) {
        const { name, phone, address } = shipping_details;
        await supabase
          .from('profiles')
          .update({ name, phone, address })
          .eq('id', user_id);
      }

      // Format items to match database expectations (product_id and quantity)
      const formattedItems = items.map(item => ({
        product_id: item.id || item.product_id,
        name: item.name,
        price: item.price,
        quantity: item.qty || item.quantity || 1,
        isPart: item.isPart || false,
        kitId: item.kitId || null
      }));

      let insertData = {
        user_id,
        items: JSON.stringify(formattedItems),
        total_amount: serverAmount / 100,
        status: 'confirmed',
        razorpay_payment_id // Important: Store payment ID
      };

      let { data: order, error } = await supabase
        .from('orders')
        .insert([insertData])
        .select()
        .single();

      if (error) {
        // Handle Idempotency (Unique violation on razorpay_payment_id)
        if (error.code === '23505') {
          console.log(`[Payment] Idempotent request for payment ${razorpay_payment_id}, already processed.`);
          return res.status(200).json({
            message: 'Payment was already processed successfully',
            order: null, // Depending on frontend expectation
          });
        }
        
        console.error('Failed to save order to DB:', error);
        return res.status(500).json({ error: 'Payment verified, but failed to save order to database', details: error.message });
      }

      // Update product stock since order is confirmed
      if (formattedItems && Array.isArray(formattedItems)) {
        for (const item of formattedItems) {
          if (item.isPart && item.kitId) {
            const { data: kitData } = await supabase.from('products').select('included_parts').eq('id', item.kitId).single();
            if (kitData && kitData.included_parts) {
              const updatedParts = kitData.included_parts.map(p => {
                if (p.id === item.product_id && p.stock > 0) {
                  return { ...p, stock: Math.max(0, p.stock - item.quantity) };
                }
                return p;
              });
              await supabase.from('products').update({ included_parts: updatedParts }).eq('id', item.kitId);
            }
          } else {
            const { data: prodData } = await supabase
              .from('products')
              .select('stock')
              .eq('id', item.product_id)
              .single();
              
            if (prodData && prodData.stock > 0) {
              const newStock = Math.max(0, prodData.stock - item.quantity);
              await supabase.from('products').update({ stock: newStock }).eq('id', item.product_id);
            }
          }
        }
      }

      res.status(200).json({
        message: 'Payment verified successfully',
        order: order,
      });
    } catch (error) {
      console.error('Error verifying payment:', error);
      res.status(500).json({ error: 'Internal Server Error', details: error.message });
    }
});

module.exports = router;
