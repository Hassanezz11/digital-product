import { useState, useCallback } from 'react';
import AdminLayout from '../../../components/admin/AdminLayout';
import DataTable from '../../../components/admin/DataTable';
import StatusBadge from '../../../components/admin/StatusBadge';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import { newsletterService } from '../../../services/newsletterService';
import { Button } from '../../../components/ui/button';
import { Trash2, ToggleLeft, ToggleRight, Download, Mail } from 'lucide-react';

const NewsletterList = () => {
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [exporting, setExporting] = useState(false);

  const fetchSubscribers = useCallback(async ({ page, search }) => {
    const params = { page, per_page: 15 };
    if (search) params.search = search;
    if (statusFilter === 'active') params.is_active = true;
    if (statusFilter === 'inactive') params.is_active = false;
    return newsletterService.adminGetAll(params);
  }, [statusFilter]);

  const handleToggleActive = async (subscriber) => {
    try {
      await newsletterService.toggleActive(subscriber.id);
      setRefreshKey(k => k + 1);
    } catch (err) {
      alert('Failed to update subscriber');
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await newsletterService.delete(deleteTarget.id);
      setDeleteTarget(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete subscriber');
    } finally {
      setDeleteLoading(false);
    }
  };

  const handleExport = async () => {
    setExporting(true);
    try {
      const res = await newsletterService.export(true);
      const blob = new Blob([res.emails.join('\n')], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `newsletter-subscribers-${new Date().toISOString().split('T')[0]}.txt`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      alert('Failed to export subscribers');
    } finally {
      setExporting(false);
    }
  };

  const columns = [
    {
      header: 'Email',
      render: (row) => (
        <div className="flex items-center space-x-2">
          <Mail className="w-4 h-4 text-gray-400" />
          <span className="text-gray-900">{row.email}</span>
        </div>
      ),
    },
    {
      header: 'Status',
      render: (row) => <StatusBadge status={row.is_active ? 'active' : 'inactive'} />,
    },
    {
      header: 'Subscribed',
      render: (row) => (
        <span className="text-sm text-gray-500">{new Date(row.created_at).toLocaleDateString()}</span>
      ),
    },
    {
      header: 'Actions',
      cellClassName: 'text-right',
      render: (row) => (
        <div className="flex items-center justify-end space-x-1">
          <button onClick={() => handleToggleActive(row)} className="p-1.5 text-gray-400 hover:text-orange-500 rounded">
            {row.is_active ? <ToggleRight className="w-5 h-5 text-green-500" /> : <ToggleLeft className="w-5 h-5" />}
          </button>
          <button onClick={() => setDeleteTarget(row)} className="p-1.5 text-gray-400 hover:text-red-500 rounded">
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Newsletter</h1>
            <p className="text-gray-500 text-sm mt-1">Manage newsletter subscribers</p>
          </div>
          <Button onClick={handleExport} disabled={exporting} variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Export Emails
          </Button>
        </div>

        <DataTable
          columns={columns}
          fetchData={fetchSubscribers}
          searchPlaceholder="Search by email..."
          refreshKey={refreshKey}
          filters={
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setRefreshKey(k => k + 1); }}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">All Subscribers</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          }
        />
      </div>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleteLoading}
        title="Delete Subscriber"
        message={`Are you sure you want to delete "${deleteTarget?.email}"?`}
      />
    </AdminLayout>
  );
};

export default NewsletterList;
