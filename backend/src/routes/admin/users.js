const express = require('express');
const supabase = require('../../config/supabase.js');
const verifyToken = require('../../middleware/auth.js');
const adminOnly = require('../../middleware/adminOnly.js');
const { logAdminAction } = require('../../utils/adminLogger.js');

const router = express.Router();

router.use(verifyToken, adminOnly);

router.get('/users', async (req, res) => {
  try {
    const { data: users, error } = await supabase
      .from('profiles')
      .select('id, name, email, phone, address, role, created_at')
      .eq('role', 'customer')
      .order('created_at', { ascending: false });
    if (error) throw error;
    res.json({ users });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

router.put('/users/:id', async (req, res) => {
  try {
    const userId = req.params.id;
    const { name, phone, address } = req.body;

    const { data: user, error: checkError } = await supabase.from('profiles').select('role').eq('id', userId).single();
    if (checkError || !user) return res.status(404).json({ error: 'User not found' });
    if (user.role !== 'customer') return res.status(403).json({ error: 'Cannot edit non-customer users' });

    const { error: updateError } = await supabase.from('profiles').update({ name, phone, address }).eq('id', userId);
    if (updateError) throw updateError;
    
    await logAdminAction(req.user.id, 'UPDATE_USER_PROFILE', userId, { updated_fields: ['name', 'phone', 'address'] });
    
    res.json({ success: true, message: 'User updated successfully' });
  } catch (err) {
    console.error('Update user error:', err);
    res.status(500).json({ error: 'Failed to update user' });
  }
});

router.delete('/users/:id', async (req, res) => {
  try {
    const userId = req.params.id;

    const { data: user, error: checkError } = await supabase.from('profiles').select('role').eq('id', userId).single();
    if (checkError || !user) return res.status(404).json({ error: 'User not found' });
    if (user.role !== 'customer') return res.status(403).json({ error: 'Cannot delete non-customer users' });

    // Cascade delete manually
    await supabase.from('orders').delete().eq('user_id', userId);
    await supabase.from('workshop_registrations').delete().eq('user_id', userId);
    
    // Delete profile
    const { error: profileError } = await supabase.from('profiles').delete().eq('id', userId);
    if (profileError) throw profileError;

    // Delete user from Auth using service key
    const { error: authError } = await supabase.auth.admin.deleteUser(userId);
    if (authError) throw authError;

    await logAdminAction(req.user.id, 'DELETE_USER', userId);

    res.json({ success: true, message: 'User deleted successfully' });
  } catch (err) {
    console.error('Delete user error:', err);
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

router.get('/stats', async (req, res) => {
  try {
    const [
      { count: totalProducts },
      { count: totalWorkshops },
      { count: totalUsers },
      { count: totalRegistrations },
      { data: allOrders }
    ] = await Promise.all([
      supabase.from('products').select('*', { count: 'exact', head: true }),
      supabase.from('workshops').select('*', { count: 'exact', head: true }),
      supabase.from('profiles').select('*', { count: 'exact', head: true }),
      supabase.from('workshop_registrations').select('*', { count: 'exact', head: true }),
      supabase.from('orders').select('*') // Get all orders to calculate revenue and top products
    ]);

    const totalOrders = allOrders ? allOrders.length : 0;
    
    let totalRevenue = 0;
    let revenueThisMonth = 0;
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const ordersByStatus = {
      pending: 0,
      confirmed: 0,
      shipped: 0,
      delivered: 0,
      cancelled: 0
    };
    
    const productSales = {};

    if (allOrders) {
      allOrders.forEach(order => {
        if (order.status !== 'cancelled') {
          totalRevenue += (Number(order.total_amount) || 0);
          
          const orderDate = new Date(order.created_at);
          if (orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear) {
            revenueThisMonth += (Number(order.total_amount) || 0);
          }
        }
        
        if (ordersByStatus[order.status] !== undefined) {
          ordersByStatus[order.status]++;
        } else {
          ordersByStatus[order.status] = 1;
        }
        
        // Count products
        if (order.items && Array.isArray(order.items) && order.status !== 'cancelled') {
          order.items.forEach(item => {
            if (!productSales[item.name]) {
              productSales[item.name] = 0;
            }
            productSales[item.name] += (Number(item.qty) || 1);
          });
        }
      });
    }

    const topProducts = Object.entries(productSales)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5); // top 5

    res.json({
      totalProducts: totalProducts || 0,
      totalOrders,
      totalWorkshops: totalWorkshops || 0,
      totalUsers: totalUsers || 0,
      totalRegistrations: totalRegistrations || 0,
      totalRevenue,
      revenueThisMonth,
      ordersByStatus,
      topProducts,
      recentOrders: allOrders ? allOrders.sort((a,b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 10) : []
    });
  } catch (err) {
    console.error('Stats error:', err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
});

module.exports = router;
