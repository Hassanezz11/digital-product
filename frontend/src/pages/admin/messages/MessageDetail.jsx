import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import AdminLayout from '../../../components/admin/AdminLayout';
import StatusBadge from '../../../components/admin/StatusBadge';
import { contactService } from '../../../services/contactService';
import { Button } from '../../../components/ui/button';
import { ArrowLeft, Loader2, Send, Mail, User, Calendar, MessageSquare } from 'lucide-react';

const MessageDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null);
  const [reply, setReply] = useState('');
  const [sending, setSending] = useState(false);
  const [statusUpdating, setStatusUpdating] = useState(false);

  useEffect(() => {
    fetchMessage();
  }, [id]);

  const fetchMessage = async () => {
    setLoading(true);
    try {
      const res = await contactService.adminGetById(id);
      setMessage(res.message);
      // Mark as read if unread
      if (res.message.status === 'unread') {
        await contactService.updateStatus(id, 'read');
        setMessage(prev => ({ ...prev, status: 'read' }));
      }
    } catch (err) {
      alert('Failed to load message');
      navigate('/admin/messages');
    } finally {
      setLoading(false);
    }
  };

  const handleReply = async () => {
    if (!reply.trim()) return;
    setSending(true);
    try {
      await contactService.reply(id, reply);
      setReply('');
      fetchMessage();
    } catch (err) {
      alert('Failed to send reply');
    } finally {
      setSending(false);
    }
  };

  const handleStatusChange = async (newStatus) => {
    setStatusUpdating(true);
    try {
      await contactService.updateStatus(id, newStatus);
      setMessage(prev => ({ ...prev, status: newStatus }));
    } catch (err) {
      alert('Failed to update status');
    } finally {
      setStatusUpdating(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  if (!message) return null;

  return (
    <AdminLayout>
      <div className="space-y-6 max-w-4xl">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button onClick={() => navigate('/admin/messages')} className="p-2 hover:bg-gray-100 rounded-lg">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Message Details</h1>
              <p className="text-gray-500 text-sm mt-1">View and reply to message</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <select
              value={message.status}
              onChange={(e) => handleStatusChange(e.target.value)}
              disabled={statusUpdating}
              className="border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="unread">Unread</option>
              <option value="read">Read</option>
              <option value="replied">Replied</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>

        {/* Message Card */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          {/* Sender Info */}
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                  <User className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{message.user?.name || 'Unknown User'}</h3>
                  <p className="text-sm text-gray-500 flex items-center">
                    <Mail className="w-3.5 h-3.5 mr-1" />
                    {message.user?.email || 'No email'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <StatusBadge status={message.status} />
                <p className="text-xs text-gray-400 mt-2 flex items-center justify-end">
                  <Calendar className="w-3 h-3 mr-1" />
                  {new Date(message.created_at).toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          {/* Subject & Message */}
          <div className="p-6">
            <h4 className="font-semibold text-gray-900 mb-3">{message.subject}</h4>
            <p className="text-gray-700 whitespace-pre-wrap">{message.message}</p>
          </div>

          {/* Admin Reply (if exists) */}
          {message.admin_reply && (
            <div className="p-6 bg-orange-50 border-t border-orange-100">
              <div className="flex items-center space-x-2 mb-3">
                <MessageSquare className="w-4 h-4 text-orange-600" />
                <span className="font-medium text-orange-800">Your Reply</span>
                {message.replied_at && (
                  <span className="text-xs text-orange-600">
                    {new Date(message.replied_at).toLocaleString()}
                  </span>
                )}
              </div>
              <p className="text-gray-700 whitespace-pre-wrap">{message.admin_reply}</p>
            </div>
          )}
        </div>

        {/* Reply Form */}
        {message.status !== 'archived' && (
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h3 className="font-semibold text-gray-900 mb-4">
              {message.admin_reply ? 'Send Another Reply' : 'Reply to Message'}
            </h3>
            <textarea
              value={reply}
              onChange={(e) => setReply(e.target.value)}
              rows={5}
              placeholder="Type your reply here..."
              className="w-full px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <div className="flex justify-end mt-4">
              <Button onClick={handleReply} disabled={sending || !reply.trim()} className="bg-orange-500 hover:bg-orange-600 text-white">
                {sending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Send className="w-4 h-4 mr-2" />}
                Send Reply
              </Button>
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default MessageDetail;
