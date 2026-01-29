const statusStyles = {
  // Orders
  pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  processing: 'bg-blue-50 text-blue-700 border-blue-200',
  completed: 'bg-green-50 text-green-700 border-green-200',
  cancelled: 'bg-red-50 text-red-700 border-red-200',
  refunded: 'bg-gray-50 text-gray-700 border-gray-200',
  failed: 'bg-red-50 text-red-700 border-red-200',

  // Reviews
  approved: 'bg-green-50 text-green-700 border-green-200',
  rejected: 'bg-red-50 text-red-700 border-red-200',

  // Products
  draft: 'bg-gray-50 text-gray-700 border-gray-200',
  published: 'bg-green-50 text-green-700 border-green-200',
  archived: 'bg-yellow-50 text-yellow-700 border-yellow-200',

  // Messages
  unread: 'bg-orange-50 text-orange-700 border-orange-200',
  read: 'bg-blue-50 text-blue-700 border-blue-200',
  replied: 'bg-green-50 text-green-700 border-green-200',
  closed: 'bg-gray-50 text-gray-700 border-gray-200',

  // Generic
  active: 'bg-green-50 text-green-700 border-green-200',
  inactive: 'bg-gray-50 text-gray-700 border-gray-200',

  // Roles
  admin: 'bg-purple-50 text-purple-700 border-purple-200',
  user: 'bg-blue-50 text-blue-700 border-blue-200',
};

const StatusBadge = ({ status, className = '' }) => {
  const style = statusStyles[status] || 'bg-gray-50 text-gray-700 border-gray-200';

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${style} ${className}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
