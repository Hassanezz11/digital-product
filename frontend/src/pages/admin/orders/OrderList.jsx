import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AdminLayout from '../../../components/admin/AdminLayout';
import DataTable from '../../../components/admin/DataTable';
import StatusBadge from '../../../components/admin/StatusBadge';
import { orderService } from '../../../services/orderService';

const OrderList = () => {
  const navigate = useNavigate();
  const [statusFilter, setStatusFilter] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);

  const fetchOrders = useCallback(async ({ page, search }) => {
    const params = { page, per_page: 15 };
    if (search) params.search = search;
    if (statusFilter) params.status = statusFilter;
    return orderService.adminGetAll(params);
  }, [statusFilter]);

  const formatPrice = (p) => new Intl.NumberFormat('fr-MA', { style: 'currency', currency: 'MAD' }).format(p || 0);

  const columns = [
    {
      header: 'Order #',
      render: (row) => (
        <span className="font-medium text-orange-500">#{row.order_number}</span>
      ),
    },
    {
      header: 'Customer',
      render: (row) => (
        <div>
          <p className="font-medium text-gray-900">{row.user?.name || 'N/A'}</p>
          <p className="text-xs text-gray-500">{row.user?.email || row.billing_email}</p>
        </div>
      ),
    },
    {
      header: 'Items',
      render: (row) => <span className="text-gray-600">{row.order_items_count ?? row.orderItems?.length ?? '-'}</span>,
    },
    {
      header: 'Total',
      render: (row) => <span className="font-medium text-gray-900">{formatPrice(row.final_amount)}</span>,
    },
    {
      header: 'Payment',
      render: (row) => <span className="text-gray-500 capitalize">{row.payment_method || '-'}</span>,
    },
    {
      header: 'Status',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Date',
      render: (row) => <span className="text-gray-500">{new Date(row.created_at).toLocaleDateString()}</span>,
    },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Orders</h1>
          <p className="text-gray-500 text-sm mt-1">Manage customer orders</p>
        </div>

        <DataTable
          columns={columns}
          fetchData={fetchOrders}
          searchPlaceholder="Search by order number, customer name or email..."
          refreshKey={refreshKey}
          onRowClick={(row) => navigate(`/admin/orders/${row.order_number}`)}
          filters={
            <select
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setRefreshKey(k => k + 1); }}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
              <option value="refunded">Refunded</option>
            </select>
          }
        />
      </div>
    </AdminLayout>
  );
};

export default OrderList;
