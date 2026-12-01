import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Star } from 'lucide-react';
import { submitReview } from '../services/api';
import useStore from '../store/useStore';

const ReviewModal = ({ isOpen, onClose, productId, orderId, productName }) => {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const showToast = useStore(state => state.showToast);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      showToast('Please select a rating', 'error');
      return;
    }

    setIsSubmitting(true);
    try {
      await submitReview({
        product_id: productId,
        order_id: orderId,
        rating,
        comment
      });
      showToast('Review submitted successfully!', 'success');
      onClose();
    } catch (err) {
      console.error(err);
      const errorMsg = err.response?.data?.error || 'Failed to submit review';
      showToast(errorMsg, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
        onClick={onClose}
      />
      <div className="relative bg-[#111111] border border-primary-accent/30 rounded-2xl w-full max-w-md p-6 shadow-2xl z-10">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
        >
          <X size={20} />
        </button>
        
        <h2 className="text-xl font-bold mb-2">Write a Review</h2>
        <p className="text-sm text-gray-400 mb-6">For {productName}</p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm text-gray-300">Your Rating</span>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="p-1 focus:outline-none transition-transform hover:scale-110"
                >
                  <Star 
                    size={32} 
                    className={`transition-colors ${
                      star <= (hoverRating || rating)
                        ? 'fill-[#FF6B00] text-[#FF6B00]' 
                        : 'text-gray-600'
                    }`} 
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-gray-300">Comment (Optional)</label>
            <textarea
              rows="4"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Tell us what you thought about this product..."
              className="w-full bg-[#1A1A1A] border border-gray-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary-accent resize-none placeholder-gray-600"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full font-bold py-3 px-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-2 ${
              isSubmitting 
                ? 'bg-[#1A1A1A] text-gray-400 cursor-not-allowed' 
                : 'bg-primary-accent text-black hover:bg-[#ff8a00] shadow-[0_0_15px_rgba(255,107,0,0.4)]'
            }`}
          >
            {isSubmitting ? 'Submitting...' : 'Submit Review'}
          </button>
        </form>
      </div>
    </div>,
    document.body
  );
};

export default ReviewModal;
