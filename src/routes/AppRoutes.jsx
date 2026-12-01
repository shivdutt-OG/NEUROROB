import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import DIYProducts from '../pages/DIYProducts';
import ProductDetails from '../pages/ProductDetails';
import NotFound from '../pages/NotFound';
import ProtectedRoute from './ProtectedRoute';
import CustomerDashboard from '../pages/dashboard/CustomerDashboard';
import AdminDashboard from '../pages/admin/AdminDashboard';

import OrderSuccess from '../pages/OrderSuccess';
import OrderFailed from '../pages/OrderFailed';
import Terms from '../pages/Terms';
import Privacy from '../pages/Privacy';
import Refund from '../pages/Refund';
import AIAgent from '../pages/AIAgent';
import Certificates from '../pages/Certificates';
import Resources from '../pages/Resources';
import Workspace from '../pages/Workspace';
import Traceworks from '../pages/Traceworks';
import Layerworks from '../pages/Layerworks';
import ProtoLab from '../pages/ProtoLab';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<DIYProducts />} />
      <Route path="/products/:id" element={<ProductDetails />} />
      <Route path="/ai-agent" element={<AIAgent />} />
      <Route path="/workspace" element={<Workspace />} />
      <Route path="/terms" element={<Terms />} />
      <Route path="/privacy" element={<Privacy />} />
      <Route path="/refund" element={<Refund />} />
      <Route path="/certificates" element={<Certificates />} />
      <Route path="/resources" element={<Resources />} />
      <Route path="/services/traceworks" element={<Traceworks />} />
      <Route path="/services/layerworks" element={<Layerworks />} />
      <Route path="/services/protolab" element={<ProtoLab />} />
      
      {/* Protected Customer Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<CustomerDashboard />} />
        <Route path="/order-success/:id" element={<OrderSuccess />} />
        <Route path="/order-failed" element={<OrderFailed />} />
      </Route>

      {/* Protected Admin Routes */}
      <Route element={<ProtectedRoute adminOnly={true} />}>
        <Route path="/admin" element={<AdminDashboard />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;