const express = require('express');
const router = express.Router();
const supabase = require('../../config/supabase.js');

// GET /api/admin/reviews
// Get all reviews with user and product information
router.get('/', async (req, res) => {
  try {
    const { data: reviews, error } = await supabase
      .from('reviews')
      .select(`
        id,
        rating,
        comment,
        user_id,
        created_at,
        products:product_id ( id, name, image_url )
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('[Admin Reviews] Fetch Error:', error);
      return res.status(500).json({ error: error.message });
    }

    if (!reviews || reviews.length === 0) {
      return res.json({ reviews: [] });
    }

    // Fetch profiles separately because foreign key is on auth.users, not public.profiles
    const userIds = [...new Set(reviews.map(r => r.user_id))].filter(Boolean);
    const { data: profiles } = await supabase
      .from('profiles')
      .select('id, name, email')
      .in('id', userIds);

    const profileMap = {};
    if (profiles) {
      profiles.forEach(p => {
        profileMap[p.id] = p;
      });
    }

    const reviewsWithProfiles = reviews.map(r => ({
      ...r,
      profiles: profileMap[r.user_id] || null
    }));

    res.json({ reviews: reviewsWithProfiles });
  } catch (err) {
    console.error('[Admin Reviews] Catch Error:', err);
    res.status(500).json({ error: 'Server error fetching reviews' });
  }
});

// DELETE /api/admin/reviews/:id
// Delete a review
router.delete('/:id', async (req, res) => {
  try {
    const reviewId = req.params.id;
    
    // Get product_id before deleting so we can update the average rating
    const { data: reviewToDel, error: fetchErr } = await supabase
      .from('reviews')
      .select('product_id')
      .eq('id', reviewId)
      .single();
      
    if (fetchErr) throw fetchErr;

    const { error: delError } = await supabase
      .from('reviews')
      .delete()
      .eq('id', reviewId);

    if (delError) throw delError;

    // Recalculate average rating for the product
    if (reviewToDel && reviewToDel.product_id) {
      const { data: remainingReviews } = await supabase
        .from('reviews')
        .select('rating')
        .eq('product_id', reviewToDel.product_id);
        
      let avg = 0;
      if (remainingReviews && remainingReviews.length > 0) {
        avg = remainingReviews.reduce((sum, r) => sum + r.rating, 0) / remainingReviews.length;
      }
      
      await supabase.from('products').update({ rating: avg.toFixed(1) }).eq('id', reviewToDel.product_id);
    }

    res.json({ message: 'Review deleted successfully' });
  } catch (err) {
    console.error('[Admin Reviews] Delete Error:', err);
    res.status(500).json({ error: 'Server error deleting review' });
  }
});

module.exports = router;
