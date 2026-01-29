import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../components/admin/AdminLayout';
import DataTable from '../../../components/admin/DataTable';
import StatusBadge from '../../../components/admin/StatusBadge';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import { contactService } from '../../../services/contactService';
import { Eye, Trash2, Mail } from 'lucide-react';

const MessageList = () => {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchMessages = useCallback(async ({ page, search }) => {
    const params = { page, per_page: 15 };
    if (search) params.search = search;
    if (statusFilter) params.status = statusFilter;
    return contactService.adminGetAll(params);
  }, [statusFilter]);

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await contactService.delete(deleteTarget.id);
      setDeleteTarget(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete message');
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns = [
    {
      header: 'From',
      render: (row) => (
        <div>
          <p className="font-medium text-gray-900">{row.name}</p>
          <p className="text-xs text-gray-500">{row.email}</p>
        </div>
      ),
    },
    {
      header: 'Subject',
      render: (row) => (
        <div>
          <p className="text-sm text-gray-900 line-clamp-1">{row.subject}</p>
          <p className="text-xs text-gray-500 line-clamp-1">{row.message?.substring(0, 50)}...</p>
        </div>
      ),
    },
    {
      header: 'Status',
      render: (row) => <StatusBadge status={row.status || 'unread'} />,
    },
    {
      header: 'Date',
      render: (row) => (
        <span className="text-sm text-gray-500">{new Date(row.created_at).toLocaleDateString()}</span>
      ),
    },
    {
      header: 'Actions',
      cellClassName: 'text-right',
      render: (row) => (
        <div className="flex items-center justify-end space-x-1">
          <button onClick={() => navigate(`/admin/messages/${row.id}`)} className="p-1.5 text-gray-400 hover:text-orange-500 rounded">
            <Eye className="w-4 h-4" />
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
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-500 text-sm mt-1">Manage contact form submissions</p>
        </div>

        <DataTable
          columns={columns}
          fetchData={fetchMessages}
          searchPlaceholder="Search messages..."
          refreshKey={refreshKey}
          onRowClick={(row) => navigate(`/admin/messages/${row.id}`)}
          filters={
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setRefreshKey(k => k + 1); }}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">All Messages</option>
              <option value="unread">Unread</option>
              <option value="read">Read</option>
              <option value="replied">Replied</option>
              <option value="archived">Archived</option>
            </select>
          }
        />
      </div>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleteLoading}
        title="Delete Message"
        message="Are you sure you want to delete this message?"
      />
    </AdminLayout>
  );
};

export default MessageList;
