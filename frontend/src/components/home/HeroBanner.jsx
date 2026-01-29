import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { ChevronLeft, ChevronRight, Play, Sparkles } from 'lucide-react';

// Default banners (will be replaced by API data)
const defaultBanners = [
  {
    id: 1,
    title: 'Master Digital Skills',
    subtitle: 'Learn from industry experts and transform your career with our premium courses',
    image_url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1920&q=80',
    button_text: 'Explore Courses',
    button_url: '/products?type=course',
    gradient: 'from-orange-600/90 to-orange-800/90',
  },
  {
    id: 2,
    title: 'AI-Powered Solutions',
    subtitle: 'Discover custom AI agents designed to automate your workflow and boost productivity',
    image_url: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1920&q=80',
    button_text: 'View AI Agents',
    button_url: '/products?type=ai_agent',
    gradient: 'from-gray-900/90 to-gray-800/90',
  },
  {
    id: 3,
    title: 'Premium Templates',
    subtitle: 'Kickstart your projects with professionally designed templates and resources',
    image_url: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=1920&q=80',
    button_text: 'Browse Templates',
    button_url: '/products?type=template',
    gradient: 'from-orange-500/90 to-red-600/90',
  },
];

const HeroBanner = ({ banners = defaultBanners }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // console.log('HeroBanner received banners:', banners);
  // console.log('banners.length:', banners?.length);
  
  const activeBanners = banners && banners.length > 0 ? banners : defaultBanners;
  
  // console.log('activeBanners:', activeBanners);

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % activeBanners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, activeBanners.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % activeBanners.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + activeBanners.length) % activeBanners.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  return (
    <section className="relative h-[600px] md:h-[700px] overflow-hidden">
      {/* Slides */}
      {activeBanners.map((banner, index) => (
        <div
          key={banner.id}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            index === currentSlide
              ? 'opacity-100 scale-100'
              : 'opacity-0 scale-105'
          }`}
        >
          {/* Background Image */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${banner.image_url})` }}
          />

          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient || 'from-orange-600/90 to-orange-800/90'}`} />

          {/* Decorative Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-300/10 rounded-full blur-3xl" />
            <div className="absolute top-1/2 left-1/3 w-64 h-64 bg-orange-400/10 rounded-full blur-2xl" />
          </div>

          {/* Content */}
          <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
            <div className={`max-w-2xl transition-all duration-700 delay-300 ${
              index === currentSlide
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}>
              {/* Badge */}
              <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-full mb-6">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-medium">New Arrivals Every Week</span>
              </div>

              {/* Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                {banner.title}
              </h1>

              {/* Subtitle */}
              <p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed">
                {banner.subtitle}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to={banner.button_url || '/products'}>
                  <Button
                    size="lg"
                    className="bg-white text-orange-600 hover:bg-gray-100 px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    {banner.button_text || 'Explore Now'}
                  </Button>
                </Link>
                {/* <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold backdrop-blur-sm"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Watch Demo
                </Button> */}
              </div>

              {/* Stats */}
              <div className="flex items-center space-x-8 mt-12">
                <div className="text-white">
                  <div className="text-3xl font-bold">10K+</div>
                  <div className="text-white/70 text-sm">Happy Customers</div>
                </div>
                <div className="w-px h-12 bg-white/30" />
                <div className="text-white">
                  <div className="text-3xl font-bold">500+</div>
                  <div className="text-white/70 text-sm">Digital Products</div>
                </div>
                <div className="w-px h-12 bg-white/30 hidden sm:block" />
                <div className="text-white hidden sm:block">
                  <div className="text-3xl font-bold">4.9</div>
                  <div className="text-white/70 text-sm">Average Rating</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 group"
      >
        <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 backdrop-blur-sm text-white rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300 group"
      >
        <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
      </button>

      {/* Dots Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-3">
        {activeBanners.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 ${
              index === currentSlide
                ? 'w-8 h-3 bg-white rounded-full'
                : 'w-3 h-3 bg-white/50 rounded-full hover:bg-white/70'
            }`}
          />
        ))}
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V120Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
};

export default HeroBanner;
