import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getProducts, adminUpdateProduct, adminDeleteProduct } from '../services/api';

/**
 * Global Zustand store for the NeuroRob app.
 * Persisted to localStorage to maintain state across reloads.
 */
const useStore = create(
  persist(
    (set, get) => ({
      // Auth State
      user: null,
      token: null,
      isAuthenticated: false,
      hydrated: false,
      setHydrated: (val) => set({ hydrated: val }),
      login: (userData, token, refreshToken) => {
        // Save to standalone keys (already working):
        localStorage.setItem('neurorob_token', token);
        if (refreshToken) {
          localStorage.setItem('neurorob_refresh_token', refreshToken);
        }
        localStorage.setItem('neurorob_user', JSON.stringify(userData));

        // Also update Zustand state:
        set({
          user: userData,
          token,
          isAuthenticated: true
        });
      },
      logout: () => {
        localStorage.removeItem('neurorob_token');
        localStorage.removeItem('neurorob_refresh_token');
        localStorage.removeItem('neurorob_user');
        set({
          user: null,
          token: null,
          isAuthenticated: false
        });
      },
      updateUser: (userData) => set((state) => {
        const updatedUser = { ...state.user, ...userData };
        localStorage.setItem('neurorob_user', JSON.stringify(updatedUser));
        return { user: updatedUser };
      }),

      // Theme
      theme: 'dark',
      toggleTheme: () =>
        set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

      // Recent Products
      recentProducts: [],
      addRecentProduct: (product) => set((state) => {
        const filtered = (state.recentProducts || []).filter(p => p.id !== product.id);
        const newRecent = [product, ...filtered].slice(0, 4); // Keep last 4 products
        return { recentProducts: newRecent };
      }),

      // Products Catalog (Hydrated from DB)
      productsList: [],
      fetchProducts: async () => {
        try {
          const products = await getProducts();
          set({ productsList: Array.isArray(products) ? products : [] });
        } catch (error) {
          console.error("Failed to fetch products for store", error);
        }
      },

      updateProduct: async (id, newPrice, newStock) => {
        try {
          await adminUpdateProduct(id, { price: newPrice, stock: newStock });
          
          set((state) => {
            // Update the productsList
            const newProductsList = state.productsList.map(p => 
              p.id === id ? { ...p, price: newPrice, stock: newStock } : p
            );
            
            // Update any existing cart items to reflect new price
            const newCart = state.cart.map(item => 
              item.id === id ? { ...item, price: newPrice } : item
            );
            
            // Note: If newStock is lower than what's in cart, we might want to cap it.
            // Let's cap it to the new stock if needed.
            const cappedCart = newCart.map(item => 
              item.id === id && item.qty > newStock 
                ? { ...item, qty: newStock } 
                : item
            ).filter(item => item.qty > 0); // remove if stock is 0

            return { productsList: newProductsList, cart: cappedCart };
          });
          
          get().showToast("Product updated successfully", "success");
        } catch (error) {
          console.error("Failed to update product", error);
          get().showToast("Failed to update product", "error");
          throw error;
        }
      },
      deleteProduct: async (id) => {
        try {
          await adminDeleteProduct(id);
          
          set((state) => ({
            productsList: state.productsList.filter(p => p.id !== id),
            cart: state.cart.filter(item => item.id !== id)
          }));
          
          get().showToast("Product deleted", "success");
        } catch (error) {
          console.error("Failed to delete product", error);
          get().showToast("Failed to delete product", "error");
          throw error;
        }
      },

      // Cart
      cart: [],
      addToCart: (product, quantityToAdd = 1) => {
        const state = get();
        const existing = state.cart.find((item) => item.id === product.id);
        const currentQty = existing ? existing.qty : 0;
        
        // Find latest product info from productsList
        const storeProduct = state.productsList.find(p => p.id === product.id);
        const latestStock = storeProduct?.stock ?? product.stock;
        
        // Fallback to 999 if undefined/null
        const availableStock = latestStock != null ? parseInt(latestStock, 10) : 999;
        const requestedTotal = currentQty + quantityToAdd;
        
        if (requestedTotal > availableStock) {
          const allowedToAdd = availableStock - currentQty;
          
          if (allowedToAdd <= 0) {
            alert(`Out of stock! Maximum quantity available is ${availableStock}. You already have ${currentQty} in your cart.`);
            return;
          } else {
            alert(`Limited Stock! Only ${availableStock} items are available. Adding the remaining ${allowedToAdd} units to your cart.`);
            set((state) => ({
              cart: existing 
                ? state.cart.map((item) => item.id === product.id ? { ...item, qty: availableStock } : item)
                : [...state.cart, { ...product, qty: availableStock }]
            }));
            state.showToast(`Added remaining ${allowedToAdd} to cart`, "success");
            return;
          }
        }

        // Happy path
        set((state) => {
          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.id === product.id ? { ...item, qty: item.qty + quantityToAdd } : item,
              ),
            };
          }
          return { cart: [...state.cart, { ...product, qty: quantityToAdd }] };
        });
        state.showToast("Added to cart", "success");
      },
      removeFromCart: (id) =>
        set((state) => ({ cart: state.cart.filter((item) => item.id !== id) })),
      clearCart: () => set({ cart: [] }),

      // Wishlist
      wishlist: [],
      toggleWishlist: (product) =>
        set((state) => {
          const exists = state.wishlist.some((item) => item.id === product.id);
          return {
            wishlist: exists
              ? state.wishlist.filter((item) => item.id !== product.id)
              : [...state.wishlist, product],
          };
        }),

      // Toasts
      toasts: [],
      showToast: (message, type = 'success') => {
        const id = Date.now() + Math.random();
        set((state) => ({
          toasts: [...state.toasts, { id, message, type }],
        }));
        setTimeout(() => {
          set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
        }, 2600);
      },
      removeToast: (id) =>
        set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),

      // Selectors
      getCartCount: () => get().cart.reduce((total, item) => total + item.qty, 0),
      getCartTotal: () =>
        get().cart.reduce((total, item) => total + item.price * item.qty, 0),
    }),
    {
      name: 'neurorob-store',
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.productsList = Array.isArray(state.productsList) ? state.productsList : [];
          state.cart = Array.isArray(state.cart) ? state.cart : [];
          state.wishlist = Array.isArray(state.wishlist) ? state.wishlist : [];
          state.recentProducts = Array.isArray(state.recentProducts) ? state.recentProducts : [];
        }
        state?.setHydrated(true);
      },
      // We explicitly whitelist what to persist so we don't persist ephemeral state like toasts
      partialize: (state) => ({
        theme: state.theme,
        cart: state.cart,
        wishlist: state.wishlist,
        productsList: state.productsList,
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
        recentProducts: state.recentProducts
      })
    }
  )
);

export default useStore;
