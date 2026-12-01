const express = require('express');
const { body, validationResult } = require('express-validator');
const { createClient } = require('@supabase/supabase-js');
const supabase = require('../config/supabase.js');
const verifyToken = require('../middleware/auth.js');
const logger = require('../utils/logger.js');
// We need authLimiter from server.js, but requiring server.js might cause circular dependencies.
// Let's create a separate file for rate limiters, or just define it here.
const rateLimit = require('express-rate-limit');

const authClient = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_SERVICE_KEY,
  {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  }
);

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { error: 'Too many login attempts from this IP, please try again after 15 minutes' }
});

const router = express.Router();

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: 'Validation failed', details: errors.array() });
  }
  next();
};

router.post(
  '/register',
  authLimiter,
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 6 }),
    body('name').notEmpty().trim().escape(),
    body('phone').optional().trim().escape(),
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const { email, password, name, phone } = req.body;
      const normalizedEmail = email.toLowerCase();

      // OTP/email verification has been removed.
      // New accounts are confirmed immediately.
      const { data: authData, error: authError } =
        await supabase.auth.admin.createUser({
          email: normalizedEmail,
          password,
          email_confirm: true
        });

      if (authError) {
        return res.status(400).json({ error: authError.message });
      }

      const userId = authData.user.id;

      const { error: profileError } = await supabase
        .from('profiles')
        .insert([
          {
            id: userId,
            name,
            email: normalizedEmail,
            phone,
            role: 'customer'
          }
        ]);

      if (profileError) {
        await supabase.auth.admin.deleteUser(userId);
        return res.status(500).json({ error: 'Failed to create user profile' });
      }

      res.status(201).json({
        message: 'Registration successful! You can now login with your credentials.',
        email: normalizedEmail
      });
    } catch (error) {
      console.error('Registration Error:', error);
      res.status(500).json({ error: 'Internal server error during registration' });
    }
  }
);

router.post(
  '/login',
  authLimiter,
  [
    body('email').isEmail().normalizeEmail(),
    body('password').notEmpty()
  ],
  handleValidationErrors,
  async (req, res) => {
    try {
      const { email, password } = req.body;
      const normalizedEmail = email.toLowerCase();
      console.log(`[Login] Attempting login for email: ${normalizedEmail}`);

      const { data, error } = await authClient.auth.signInWithPassword({
        email: normalizedEmail,
        password
      });

      if (error) {
        logger.warn(
          `[Login] Auth failed for email: ${normalizedEmail} - Reason: ${error.message}`
        );
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      logger.info(`[Login] Auth successful for user ID: ${data.user.id}`);

      const { user, session } = data;

      let profile = null;

      const { data: profileData, error: profileError } = await supabase
        .from('profiles')
        .select('role, name, phone, address')
        .eq('id', data.user.id)
        .single();

      if (profileError || !profileData) {
        const { data: newProfile, error: newProfileError } = await supabase
          .from('profiles')
          .insert({
            id: data.user.id,
            email: data.user.email,
            name: data.user.user_metadata?.name || 'User',
            role: 'customer'
          })
          .select()
          .single();

        if (newProfileError) {
          logger.warn(`[Login] Could not create missing profile: ${newProfileError.message}`);
        }
        profile = newProfile;
      } else {
        profile = profileData;
      }

      // Return the Supabase session immediately after password authentication.
      res.json({
        token: session.access_token,
        refresh_token: session.refresh_token,
        user: {
          id: user.id,
          email: user.email,
          name: profile?.name || user.user_metadata?.name || 'User',
          role: profile?.role || 'customer',
          phone: profile?.phone || '',
          address: profile?.address || ''
        }
      });
    } catch (error) {
      console.error('Login Error:', error);
      res.status(500).json({ error: 'Internal server error during login' });
    }
  }
);

router.post('/refresh', async (req, res) => {
  try {
    const { refresh_token } = req.body;
    if (!refresh_token) {
      return res.status(400).json({ error: 'Refresh token is required' });
    }

    const { data, error } = await authClient.auth.refreshSession({ refresh_token });

    if (error) {
      console.error('[Refresh] Auth failed:', error.message);
      return res.status(401).json({ error: 'Invalid or expired refresh token' });
    }

    let profile = null;
    if (data.user) {
      const { data: profileData } = await supabase
        .from('profiles')
        .select('role, name, phone, address')
        .eq('id', data.user.id)
        .single();
      profile = profileData;
    }

    res.json({
      token: data.session.access_token,
      refresh_token: data.session.refresh_token,
      user: {
        id: data.user.id,
        email: data.user.email,
        name: profile?.name || data.user.user_metadata?.name || 'User',
        role: profile?.role || 'customer',
        phone: profile?.phone || '',
        address: profile?.address || ''
      }
    });
  } catch (error) {
    console.error('Refresh Error:', error);
    res.status(500).json({ error: 'Internal server error during refresh' });
  }
});

router.get('/me', verifyToken, (req, res) => {
  res.json({ user: req.user });
});

router.post('/logout', verifyToken, async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    const token = authHeader.split(' ')[1];
    await supabase.auth.admin.signOut(token);
    res.json({ message: 'Logged out successfully' });
  } catch (error) {
    console.error('Logout Error:', error);
    res.status(500).json({ error: 'Internal server error during logout' });
  }
});

module.exports = router;
