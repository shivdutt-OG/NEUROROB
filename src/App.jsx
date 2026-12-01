import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import AppRoutes from './routes/AppRoutes';
import ScrollToTop from './components/ScrollToTop';
import DottedBackground from './components/DottedBackground';
import ToastContainer from './components/ToastContainer';
import ConnectionStatus from './components/ConnectionStatus';
import useStore from './store/useStore';
import { useEffect } from 'react';

function App() {
  const fetchProducts = useStore(state => state.fetchProducts);
  
  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const logout = useStore(state => state.logout);

  useEffect(() => {
    const handleRemoteLogout = () => logout();
    window.addEventListener('neurorob:logout', handleRemoteLogout);
    return () => window.removeEventListener('neurorob:logout', handleRemoteLogout);
  }, [logout]);

  return (
    <Router>
      <ScrollToTop />
      <ConnectionStatus />

      {/* Dotted particle background. Mounted at the App level so it
          appears on route. Sits on top of the body background
          (z = 0) but behind the content wrapper (z = 1), so the dots
          show through any transparent gaps in the page.
          Never blocks clicks, hidden from assistive tech. */}
      <DottedBackground />

      {/* Fixed grid background.
          Painted once on a GPU-promoted layer instead of on the body,
          so scrolling does not repaint a tiled pattern on every frame.
          Same z-index as the dots; the dots render on top by document
          order, but the grid is subtle enough that it doesn't matter
          which one is in front. */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px),' +
            'linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          backgroundPosition: 'center center',
        }}
      />

      {/* Content wrapper. `position: relative` so its children participate
          in the page flow. We intentionally do NOT set a z-index here —
          leaving it at `auto` means individual children (like the Hero's
          3D canvas wrapper at z-10) compete in the root stacking context
          and can rise above the DottedBackground (z-0), so the canvas
          correctly occludes the dots where the truck is rendered.
          Background is intentionally transparent — the body's #121212
          color shows through so the dotted particles remain visible in
          the gaps between sections and in the empty space around the
          3D model in the Hero. */}
      <div className="relative min-h-screen text-primary-text">
        <AppRoutes />
      </div>

      <ToastContainer />
    </Router>
  );
}

export default App;
