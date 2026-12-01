const supabase = require('./src/config/supabase');

async function seed() {
  console.log('Seeding data into Supabase...');

  // 1. Add sample products if missing
  const { data: products, error: pErr } = await supabase.from('products').select('*');
  if (pErr) console.error('Error fetching products:', pErr);
  
  if (!products || products.length === 0) {
    console.log('No products found, adding sample products...');
    await supabase.from('products').insert([
      { name: 'NeuroRob AI Vision Kit', price: 14999, stock: 50, is_active: true, description: 'Advanced AI Vision kit for robotics' },
      { name: 'Drone Flight Controller', price: 8999, stock: 120, is_active: true, description: 'Stable flight controller for custom drones' },
      { name: 'Robotic Arm 6-DOF', price: 24999, stock: 30, is_active: true, description: 'Six degrees of freedom robotic arm' }
    ]);
    console.log('Sample products added!');
  } else {
    console.log(`Found ${products.length} products.`);
  }

  // 2. Add sample workshops if missing
  const { data: workshops, error: wErr } = await supabase.from('workshops').select('*');
  if (wErr) console.error('Error fetching workshops:', wErr);

  if (!workshops || workshops.length === 0) {
    console.log('No workshops found, adding sample workshops...');
    await supabase.from('workshops').insert([
      { title: 'Intro to AI Robotics', date: new Date(Date.now() + 86400000*5).toISOString(), description: 'Learn the basics of AI in robotics.', available_seats: 20, max_seats: 30, status: 'approved', is_active: true },
      { title: 'Advanced Drone Building', date: new Date(Date.now() + 86400000*12).toISOString(), description: 'Build a custom drone from scratch.', available_seats: 5, max_seats: 15, status: 'approved', is_active: true },
      { title: 'ROS2 Navigation Stack', date: new Date(Date.now() + 86400000*20).toISOString(), description: 'Master autonomous navigation with ROS2.', available_seats: 12, max_seats: 20, status: 'pending', is_active: true }
    ]);
    console.log('Sample workshops added!');
  } else {
    console.log(`Found ${workshops.length} workshops.`);
  }

  console.log('Seeding complete!');
  process.exit(0);
}

seed();
