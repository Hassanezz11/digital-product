import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../../components/ui/button';
import api from '../../services/api';
import {
  Mail,
  CheckCircle,
  AlertCircle,
  Loader2,
  RefreshCw
} from 'lucide-react';

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const { user, isAuthenticated } = useAuth();

  // Check if this is a verification callback
  const id = searchParams.get('id');
  const hash = searchParams.get('hash');
  const isCallback = id && hash;

  const [loading, setLoading] = useState(isCallback);
  const [resending, setResending] = useState(false);
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState('');
  const [resendSuccess, setResendSuccess] = useState(false);

  // Handle verification callback
  useEffect(() => {
    if (isCallback) {
      verifyEmail();
    }
  }, [isCallback]);

  const verifyEmail = async () => {
    try {
      const response = await api.get(`/email/verify/${id}/${hash}`);
      setVerified(true);
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Verification failed. The link may be invalid or expired.');
    } finally {
      setLoading(false);
    }
  };

  const resendVerification = async () => {
    setResending(true);
    setError('');
    setResendSuccess(false);

    try {
      await api.post('/email/verification-notification');
      setResendSuccess(true);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send verification email.');
    } finally {
      setResending(false);
    }
  };

  // Verification callback result
  if (isCallback) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <Link to="/" className="flex items-center justify-center space-x-2">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
              <span className="text-white font-bold text-2xl">D</span>
            </div>
            <span className="text-2xl font-bold text-gray-900">
              Digital<span className="text-orange-500">Market</span>
            </span>
          </Link>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-4 shadow-xl sm:rounded-2xl sm:px-10 border border-gray-100 text-center">
            {loading ? (
              <>
                <Loader2 className="w-12 h-12 text-orange-500 animate-spin mx-auto mb-4" />
                <h2 className="text-xl font-bold text-gray-900">Verifying your email...</h2>
              </>
            ) : verified ? (
              <>
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-8 h-8 text-green-500" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Email Verified!</h2>
                <p className="text-gray-600 mb-6">
                  Your email has been successfully verified. You can now access all features.
                </p>
                <Link to={isAuthenticated ? '/dashboard' : '/login'}>
                  <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                    {isAuthenticated ? 'Go to Dashboard' : 'Sign In'}
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 text-red-500" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Verification Failed</h2>
                <p className="text-gray-600 mb-6">{error}</p>
                <div className="space-y-3">
                  {isAuthenticated && (
                    <Button
                      onClick={resendVerification}
                      disabled={resending}
                      variant="outline"
                      className="w-full"
                    >
                      {resending ? (
                        <>
                          <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Resend Verification Email
                        </>
                      )}
                    </Button>
                  )}
                  <Link to="/">
                    <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white">
                      Go to Home
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Verification pending page (for logged-in users who haven't verified)
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <Link to="/" className="flex items-center justify-center space-x-2">
          <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-2xl">D</span>
          </div>
          <span className="text-2xl font-bold text-gray-900">
            Digital<span className="text-orange-500">Market</span>
          </span>
        </Link>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-xl sm:rounded-2xl sm:px-10 border border-gray-100 text-center">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8 text-orange-500" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Verify your email</h2>
          <p className="text-gray-600 mb-2">
            We've sent a verification link to:
          </p>
          <p className="font-medium text-gray-900 mb-6">{user?.email || 'your email address'}</p>
          <p className="text-sm text-gray-500 mb-6">
            Click the link in the email to verify your account and access all features.
          </p>

          {/* Success Message */}
          {resendSuccess && (
            <div className="flex items-center space-x-2 text-green-600 bg-green-50 px-4 py-3 rounded-lg mb-4">
              <CheckCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">Verification email sent!</span>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="flex items-center space-x-2 text-red-600 bg-red-50 px-4 py-3 rounded-lg mb-4">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{error}</span>
            </div>
          )}

          <div className="space-y-3">
            <Button
              onClick={resendVerification}
              disabled={resending}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white"
            >
              {resending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Resend Verification Email
                </>
              )}
            </Button>

            <Link to="/">
              <Button variant="outline" className="w-full">
                Back to Home
              </Button>
            </Link>
          </div>

          <p className="mt-6 text-xs text-gray-400">
            Didn't receive the email? Check your spam folder.
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyEmail;
