const supabase = require('../config/supabase.js');

const verifyToken = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'Unauthorized: Missing or invalid token' });
    }

    const token = authHeader.split(' ')[1];

    // Verify token with Supabase Auth
    const { data: { user }, error: authError } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return res.status(401).json({ error: 'Unauthorized: Invalid token' });
    }

    // Fetch user profile to get the role (using service key bypasses RLS)
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (profileError || !profile) {
      return res.status(401).json({ error: 'Unauthorized: User profile not found' });
    }

    // Attach full user object including role to req.user
    req.user = {
      ...user,
      ...profile,
      role: profile.role
    };

    next();
  } catch (err) {
    console.error('Verify Token Error:', err);
    res.status(500).json({ error: 'Internal Server Error during authentication' });
  }
};

module.exports = verifyToken;
