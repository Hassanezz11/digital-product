import { useState, useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import HeroBanner from '../components/home/HeroBanner';
import FeaturedProducts from '../components/home/FeaturedProducts';
import CategoriesSection from '../components/home/CategoriesSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import CTASection from '../components/home/CTASection';
import { bannerService } from '../services/bannerService';
import { productService } from '../services/productService';
import { categoryService } from '../services/categoryService';
import React from 'react';
import { useTranslation } from 'react-i18next';

const Home = () => {
  
  const { t } = useTranslation();
  const [banners, setBanners] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bannersRes, productsRes, categoriesRes] = await Promise.all([
          bannerService.getActive(),
          productService.getFeatured(),
          categoryService.getAll(),
        ]);

        // console.log('Banner API Response:', bannersRes);
        // console.log('bannersRes.banners:', bannersRes.banners);
        
        setBanners(bannersRes.banners || []);
        setFeaturedProducts(productsRes.products || []);
        setCategories(categoriesRes.categories || []);
      } catch (error) {
        console.error('Error fetching home page data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <HeroBanner banners={banners} />
        <FeaturedProducts products={featuredProducts} />
        <CategoriesSection categories={categories} />
        <WhyChooseUs />
        <Testimonials />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
// export default Home
        