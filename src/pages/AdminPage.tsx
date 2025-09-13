import { Routes, Route } from 'react-router-dom';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { AdminDashboard } from '@/components/admin/AdminDashboard';
import { ProductApproval } from '@/components/admin/ProductApproval';
import { UserManagement } from '@/components/admin/UserManagement';
import { SellerManagement } from '@/components/admin/SellerManagement';
import { FinanceManagement } from '@/components/admin/FinanceManagement';

const Moderation = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold">Content Moderation</h1>
    <p className="text-muted-foreground">Review and moderate reels and content</p>
  </div>
);

const Support = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold">Support Tickets</h1>
    <p className="text-muted-foreground">Handle user and seller support requests</p>
  </div>
);

const Analytics = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold">Analytics</h1>
    <p className="text-muted-foreground">Platform analytics and insights</p>
  </div>
);

const Settings = () => (
  <div className="p-6">
    <h1 className="text-3xl font-bold">Admin Settings</h1>
    <p className="text-muted-foreground">Configure platform settings</p>
  </div>
);

export default function AdminPage() {
  return (
    <Routes>
      <Route path="/*" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<ProductApproval />} />
        <Route path="users" element={<UserManagement />} />
        <Route path="sellers" element={<SellerManagement />} />
        <Route path="finance" element={<FinanceManagement />} />
        <Route path="moderation" element={<Moderation />} />
        <Route path="support" element={<Support />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}