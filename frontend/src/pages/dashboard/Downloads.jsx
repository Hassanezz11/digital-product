import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import DashboardLayout from '../../components/dashboard/DashboardLayout';
import { dashboardService } from '../../services/dashboardService';
import { Button } from '../../components/ui/button';
import {
  Download,
  ChevronLeft,
  ExternalLink,
  FileText,
  Video,
  Archive,
  File,
  Lock,
  Loader2,
  Play,
  BookOpen,
  Clock,
  CheckCircle
} from 'lucide-react';

const fileTypeIcons = {
  pdf: FileText,
  video: Video,
  zip: Archive,
  rar: Archive,
  default: File,
};

const getFileIcon = (url) => {
  if (!url) return File;
  const ext = url.split('.').pop()?.toLowerCase();
  return fileTypeIcons[ext] || fileTypeIcons.default;
};

const Downloads = () => {
  const { productId } = useParams();
  const [productData, setProductData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (productId) {
      fetchProductDownloads();
    }
  }, [productId]);

  const fetchProductDownloads = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await dashboardService.getDownloadLinks(productId);
      setProductData(response);
    } catch (error) {
      console.error('Error fetching downloads:', error);
      setError(error.response?.data?.message || 'Failed to load download links');
    } finally {
      setLoading(false);
    }
  };

  if (!productId) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Downloads</h1>
            <p className="text-gray-600 mt-1">Access your purchased product files</p>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
            <Download className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Select a product</h3>
            <p className="text-gray-500 mb-6">
              Choose a product from your library to access downloads
            </p>
            <Link to="/dashboard/my-products">
              <Button className="bg-orange-500 hover:bg-orange-600 text-white">
                View My Products
              </Button>
            </Link>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="space-y-6">
          <Link
            to="/dashboard/my-products"
            className="inline-flex items-center text-gray-600 hover:text-gray-900"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to My Products
          </Link>

          <div className="bg-red-50 border border-red-200 rounded-xl p-8 text-center">
            <Lock className="w-12 h-12 mx-auto text-red-400 mb-4" />
            <h3 className="text-lg font-semibold text-red-800 mb-2">Access Denied</h3>
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const product = productData?.product;
  const access = productData?.access;
  const productLinks = product?.product_links || [];
  const courseContents = product?.course_contents || [];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Back Button */}
        <Link
          to="/dashboard/my-products"
          className="inline-flex items-center text-gray-600 hover:text-gray-900"
        >
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back to My Products
        </Link>

        {/* Product Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="flex flex-col md:flex-row">
            <div className="md:w-64 flex-shrink-0">
              <img
                src={product?.thumbnail_url || '/placeholder.png'}
                alt={product?.title}
                className="w-full h-48 md:h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">{product?.title}</h1>
                  <p className="text-gray-600 mb-4 line-clamp-2">{product?.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span className="inline-flex items-center px-2 py-1 rounded-lg bg-orange-50 text-orange-600 font-medium">
                      {product?.product_type?.replace('_', ' ')}
                    </span>
                    {access?.created_at && (
                      <span className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        Purchased {new Date(access.created_at).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-green-600 bg-green-50 px-3 py-1 rounded-full">
                  <CheckCircle className="w-4 h-4" />
                  <span className="text-sm font-medium">Owned</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Download Links */}
        {productLinks.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900 flex items-center">
                <Download className="w-5 h-5 mr-2 text-orange-500" />
                Download Files
              </h2>
            </div>
            <div className="divide-y divide-gray-100">
              {productLinks.map((link, index) => {
                const FileIcon = getFileIcon(link.url);
                return (
                  <div key={link.id || index} className="p-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                        <FileIcon className="w-5 h-5 text-gray-500" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{link.title || `Download ${index + 1}`}</p>
                        {link.description && (
                          <p className="text-sm text-gray-500">{link.description}</p>
                        )}
                      </div>
                    </div>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-lg transition-colors"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Course Contents (for courses) */}
        {courseContents.length > 0 && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900 flex items-center">
                <BookOpen className="w-5 h-5 mr-2 text-orange-500" />
                Course Contents
              </h2>
            </div>
            <div className="divide-y divide-gray-100">
              {courseContents.map((content, index) => (
                <div key={content.id || index} className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <span className="w-8 h-8 bg-orange-100 text-orange-600 rounded-full flex items-center justify-center text-sm font-medium">
                        {index + 1}
                      </span>
                      <div>
                        <h3 className="font-medium text-gray-900">{content.title}</h3>
                        {content.description && (
                          <p className="text-sm text-gray-500">{content.description}</p>
                        )}
                      </div>
                    </div>
                    {content.duration && (
                      <span className="text-sm text-gray-500 flex items-center">
                        <Clock className="w-4 h-4 mr-1" />
                        {content.duration} min
                      </span>
                    )}
                  </div>

                  {/* Content URL */}
                  {content.content_url && (
                    <div className="ml-11 mt-3">
                      <a
                        href={content.content_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white font-medium rounded-lg transition-colors"
                      >
                        {content.content_type === 'video' ? (
                          <>
                            <Play className="w-4 h-4 mr-2" />
                            Watch Video
                          </>
                        ) : (
                          <>
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Open Content
                          </>
                        )}
                      </a>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No Downloads Available */}
        {productLinks.length === 0 && courseContents.length === 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-8 text-center">
            <FileText className="w-12 h-12 mx-auto text-yellow-400 mb-4" />
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">No downloads available</h3>
            <p className="text-yellow-600">
              This product doesn't have any downloadable files yet.
            </p>
          </div>
        )}

        {/* View Product Page */}
        <div className="flex justify-center">
          <Link to={`/products/${product?.slug}`}>
            <Button variant="outline" className="border-orange-200 text-orange-500 hover:bg-orange-50">
              <ExternalLink className="w-4 h-4 mr-2" />
              View Product Page
            </Button>
          </Link>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Downloads;
