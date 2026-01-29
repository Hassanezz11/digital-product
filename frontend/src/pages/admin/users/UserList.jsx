import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../components/admin/AdminLayout';
import DataTable from '../../../components/admin/DataTable';
import StatusBadge from '../../../components/admin/StatusBadge';
import FormModal from '../../../components/admin/FormModal';
import ConfirmDialog from '../../../components/admin/ConfirmDialog';
import { userService } from '../../../services/userService';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import { Button } from '../../../components/ui/button';

const UserList = () => {
  const navigate = useNavigate();
  const [roleFilter, setRoleFilter] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [createData, setCreateData] = useState({ name: '', email: '', password: '', role: 'user' });
  const [createLoading, setCreateLoading] = useState(false);
  const [createError, setCreateError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchUsers = useCallback(async ({ page, search }) => {
    const params = { page, per_page: 15 };
    if (search) params.search = search;
    if (roleFilter) params.role = roleFilter;
    return userService.getAll(params);
  }, [roleFilter]);

  const handleCreate = async () => {
    setCreateLoading(true);
    setCreateError('');
    try {
      await userService.create(createData);
      setShowCreate(false);
      setCreateData({ name: '', email: '', password: '', role: 'user' });
      setRefreshKey(k => k + 1);
    } catch (err) {
      setCreateError(err.response?.data?.message || 'Failed to create user');
    } finally {
      setCreateLoading(false);
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await userService.delete(deleteTarget.id);
      setDeleteTarget(null);
      setRefreshKey(k => k + 1);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete user');
    } finally {
      setDeleteLoading(false);
    }
  };

  const columns = [
    {
      header: 'User',
      render: (row) => (
        <div>
          <p className="font-medium text-gray-900">{row.name}</p>
          <p className="text-xs text-gray-500">{row.email}</p>
        </div>
      ),
    },
    {
      header: 'Role',
      render: (row) => <StatusBadge status={row.role} />,
    },
    {
      header: 'Verified',
      render: (row) => (
        <span className={`text-xs font-medium ${row.email_verified_at ? 'text-green-600' : 'text-gray-400'}`}>
          {row.email_verified_at ? 'Verified' : 'Unverified'}
        </span>
      ),
    },
    {
      header: 'Joined',
      render: (row) => <span className="text-gray-500">{new Date(row.created_at).toLocaleDateString()}</span>,
    },
    {
      header: 'Actions',
      cellClassName: 'text-right',
      render: (row) => (
        <div className="flex items-center justify-end space-x-1">
          <button onClick={(e) => { e.stopPropagation(); navigate(`/admin/users/${row.id}`); }} className="p-1.5 text-gray-400 hover:text-blue-500 rounded">
            <Eye className="w-4 h-4" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); navigate(`/admin/users/${row.id}/edit`); }} className="p-1.5 text-gray-400 hover:text-orange-500 rounded">
            <Edit className="w-4 h-4" />
          </button>
          <button onClick={(e) => { e.stopPropagation(); setDeleteTarget(row); }} className="p-1.5 text-gray-400 hover:text-red-500 rounded">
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
            <h1 className="text-2xl font-bold text-gray-900">Users</h1>
            <p className="text-gray-500 text-sm mt-1">Manage user accounts</p>
          </div>
          <Button onClick={() => setShowCreate(true)} className="bg-orange-500 hover:bg-orange-600 text-white">
            <Plus className="w-4 h-4 mr-2" />
            Add User
          </Button>
        </div>

        <DataTable
          columns={columns}
          fetchData={fetchUsers}
          searchPlaceholder="Search users by name or email..."
          refreshKey={refreshKey}
          filters={
            <select
              value={roleFilter}
              onChange={(e) => { setRoleFilter(e.target.value); setRefreshKey(k => k + 1); }}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">All Roles</option>
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          }
        />
      </div>

      {/* Create Modal */}
      <FormModal
        isOpen={showCreate}
        onClose={() => { setShowCreate(false); setCreateError(''); }}
        onSubmit={handleCreate}
        title="Create User"
        loading={createLoading}
        submitLabel="Create"
      >
        {createError && <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{createError}</p>}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input
            type="text"
            value={createData.name}
            onChange={(e) => setCreateData(d => ({ ...d, name: e.target.value }))}
            required
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={createData.email}
            onChange={(e) => setCreateData(d => ({ ...d, email: e.target.value }))}
            required
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
          <input
            type="password"
            value={createData.password}
            onChange={(e) => setCreateData(d => ({ ...d, password: e.target.value }))}
            required
            minLength={8}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Role</label>
          <select
            value={createData.role}
            onChange={(e) => setCreateData(d => ({ ...d, role: e.target.value }))}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </FormModal>

      {/* Delete Confirm */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        loading={deleteLoading}
        title="Delete User"
        message={`Are you sure you want to delete "${deleteTarget?.name}"? This action cannot be undone.`}
      />
    </AdminLayout>
  );
};

export default UserList;
