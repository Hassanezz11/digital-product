import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import { useTranslation } from 'react-i18next';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { useState } from 'react';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';

const FAQs = () => {
  const { t } = useTranslation();
  const [openItems, setOpenItems] = useState(new Set());
  const [searchTerm, setSearchTerm] = useState('');

  const toggleItem = (id) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  const faqData = [
    {
      category: 'Getting Started',
      questions: [
        {
          id: 1,
          question: 'How do I create an account on DigitalMarket?',
          answer: 'Creating an account is simple! Click the "Sign Up" button in the top right corner, fill in your details, and verify your email. You can sign up as a buyer, creator, or both.'
        },
        {
          id: 2,
          question: 'What types of digital products can I find on the platform?',
          answer: 'We offer a wide variety of digital products including online courses, AI tools, templates, e-books, software, photography, audio & music, and business resources.'
        },
        {
          id: 3,
          question: 'Is DigitalMarket free to use?',
          answer: 'Yes! Browsing and purchasing products is free. However, creators pay a small commission on their sales, and some premium features may require a subscription.'
        }
      ]
    },
    {
      category: 'Purchasing & Payments',
      questions: [
        {
          id: 4,
          question: 'What payment methods do you accept?',
          answer: 'We accept major credit cards (Visa, MasterCard, American Express), PayPal, and local payment methods including CMI for Moroccan customers.'
        },
        {
          id: 5,
          question: 'Can I get a refund if I\'m not satisfied with my purchase?',
          answer: 'Yes, we offer a 30-day money-back guarantee on all digital products. Contact our support team within 30 days of purchase for a full refund.'
        },
        {
          id: 6,
          question: 'How do I download my purchased products?',
          answer: 'After purchase, you\'ll receive an email with download links. You can also access all your purchases from your dashboard under "My Products" or "Downloads".'
        }
      ]
    },
    {
      category: 'For Creators',
      questions: [
        {
          id: 7,
          question: 'How do I become a creator on DigitalMarket?',
          answer: 'Click "Become a Creator" in the footer or visit our creator signup page. Fill out your profile, verify your expertise, and start uploading your digital products.'
        },
        {
          id: 8,
          question: 'What is the commission rate for creators?',
          answer: 'Our commission rate is 15% on all sales. This includes payment processing fees, so creators keep 85% of each sale.'
        },
        {
          id: 9,
          question: 'How do I get paid for my sales?',
          answer: 'Payments are processed monthly for sales over $50. You can receive payments via PayPal, bank transfer, or other supported methods in your creator dashboard.'
        }
      ]
    },
    {
      category: 'Account & Security',
      questions: [
        {
          id: 10,
          question: 'How do I reset my password?',
          answer: 'Click "Forgot Password" on the login page, enter your email, and follow the instructions sent to your inbox to reset your password.'
        },
        {
          id: 11,
          question: 'Is my personal information secure?',
          answer: 'Yes, we use industry-standard encryption and security measures to protect your data. We never share your personal information with third parties without your consent.'
        },
        {
          id: 12,
          question: 'How do I update my account information?',
          answer: 'Go to your dashboard, click on "Settings" or "Profile", and you can update your personal information, password, and preferences.'
        }
      ]
    }
  ];

  const filteredFAQs = faqData.map(category => ({
    ...category,
    questions: category.questions.filter(q =>
      q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-orange-500 to-orange-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-orange-100">
              Find quick answers to common questions
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
              <Input
                type="text"
                placeholder="Search FAQs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 text-lg bg-white text-gray-900 placeholder:text-gray-500 border-0 rounded-xl shadow-lg focus:ring-2 focus:ring-orange-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFAQs.map((category, categoryIndex) => (
            <div key={categoryIndex} className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">{category.category}</h2>
              <div className="space-y-4">
                {category.questions.map((faq) => (
                  <div key={faq.id} className="bg-white border border-gray-200 rounded-xl overflow-hidden">
                    <button
                      onClick={() => toggleItem(faq.id)}
                      className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-semibold text-gray-900">{faq.question}</span>
                      {openItems.has(faq.id) ? (
                        <ChevronUp className="w-5 h-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-500" />
                      )}
                    </button>
                    {openItems.has(faq.id) && (
                      <div className="px-6 pb-4">
                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {filteredFAQs.length === 0 && searchTerm && (
            <div className="text-center py-12">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-600">Try adjusting your search terms or browse our help categories.</p>
            </div>
          )}
        </div>
      </section>

      {/* Contact Support */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Still have questions?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Can't find what you're looking for? Our support team is here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-orange-500 hover:bg-orange-600">
              Contact Support
            </Button>
            {/* <Button size="lg" variant="outline">
              Visit Help Center
            </Button> */}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default FAQs;