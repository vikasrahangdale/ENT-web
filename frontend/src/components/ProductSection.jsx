import React, { useState, useEffect, useRef } from 'react';
import { Cog, Shield, Car, Microscope, Factory, Wrench, ArrowRight, Sparkles } from 'lucide-react';

export default function ProductSection() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const categories = [
    { id: 'all', name: 'All Products', count: 6 },
    { id: 'industrial', name: 'Industrial', count: 3 },
    { id: 'defence', name: 'Defence & Auto', count: 2 },
    { id: 'education', name: 'Educational', count: 1 },
  ];

  const products = [
    {
      icon: Cog,
      title: 'Hydraulic Components',
      description: 'Precision-engineered hydraulic systems for industrial applications with guaranteed performance.',
      category: 'industrial',
      gradient: 'from-blue-500 via-blue-600 to-blue-700',
      features: ['High Pressure', 'Corrosion Resistant', 'ISO Certified']
    },
    {
      icon: Factory,
      title: 'Power Generation Parts',
      description: 'High-performance components for power plants and generators with extended lifespan.',
      category: 'industrial',
      gradient: 'from-emerald-500 via-emerald-600 to-emerald-700',
      features: ['Energy Efficient', 'Durable', '24/7 Support']
    },
    {
      icon: Shield,
      title: 'Defence Equipment',
      description: 'Specialized components for defence and security applications meeting global standards.',
      category: 'defence',
      gradient: 'from-rose-500 via-rose-600 to-rose-700',
      features: ['Military Grade', 'Secure Supply', 'Tested & Verified']
    },
    {
      icon: Car,
      title: 'Automobile Spares',
      description: 'Quality automotive parts for commercial and industrial vehicles with warranty.',
      category: 'defence',
      gradient: 'from-violet-500 via-violet-600 to-violet-700',
      features: ['OEM Quality', 'Easy Installation', 'Long Lasting']
    },
    {
      icon: Wrench,
      title: 'Railway Components',
      description: 'Durable spare parts for railway systems and infrastructure with safety certification.',
      category: 'industrial',
      gradient: 'from-amber-500 via-amber-600 to-amber-700',
      features: ['Safety Certified', 'Weather Proof', 'Low Maintenance']
    },
    {
      icon: Microscope,
      title: 'Laboratory Equipment',
      description: 'Scientific instruments and educational lab equipment with precision calibration.',
      category: 'education',
      gradient: 'from-cyan-500 via-cyan-600 to-cyan-700',
      features: ['Precision Calibrated', 'Educational Use', 'User Manual']
    },
  ];


   const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };


  

  const filteredProducts =
    activeCategory === 'all'
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-blue-100/50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-4 border border-blue-200/50">
            <Sparkles className="w-4 h-4" />
            <span>Our Products</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-gray-900 to-blue-800 bg-clip-text text-transparent mt-4 mb-6">
            Comprehensive Product Range
            <span className="block text-3xl md:text-5xl font-semibold text-gray-700 mt-2"></span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-medium">
            From industrial machinery to educational equipment, we supply premium quality products 
            across multiple sectors with global standards.
          </p>
        </div>

        
        <div
          className={`flex flex-wrap justify-center gap-3 mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              onMouseEnter={() => {}}
              className={`relative px-6 py-3 rounded-xl gap-10 font-semibold transition-all duration-500 group overflow-hidden ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-2xl shadow-blue-500/25 scale-105'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-200/80 hover:border-blue-200 hover:shadow-lg'
              }`}
            >
              <span className="relative z-10 flex items-center gap-3">
                {category.name}
                <span className={`text-xs px-2 py-1 rounded-full ${
                  activeCategory === category.id 
                    ? 'bg-white/20 text-white/90' 
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {category.count}
                </span>
              </span>
              
              {/* Hover effect */}
              <div className={`absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
                activeCategory === category.id ? 'hidden' : ''
              }`}></div>
            </button>
          ))}
        </div>

        {/* Product Cards */}
        <div
          className={`grid md:grid-cols-2 xl:grid-cols-3 gap-8 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {filteredProducts.map((product, index) => (
            <div
              key={product.title}
              style={{ transitionDelay: `${index * 100}ms` }}
              className="group relative"
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Card */}
              <div className="bg-white rounded-xl overflow-hidden  border border-gray-200/60 transform hover:scale-[1.02] transition-all duration-500 h-full flex flex-col">
                
                {/* Header with Gradient */}
                <div className={`relative h-48 bg-gradient-to-br ${product.gradient} overflow-hidden`}>
                  {/* Animated background pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-4 right-4 w-20 h-20 bg-white rounded-full"></div>
                    <div className="absolute bottom-4 left-4 w-16 h-16 bg-white rounded-full"></div>
                  </div>
                  
                  {/* Icon */}
                  <div className="relative z-10 h-full flex items-center justify-center">
                    <div className={`p-4 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30  transition-all duration-500 ${
                      hoveredCard === index ? 'rotate-12' : ''
                    }`}>
                      <product.icon className="w-12 h-12 text-white" />
                    </div>
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/20 backdrop-blur-sm text-white/90 text-xs px-3 py-1.5 rounded-full border border-white/30 font-medium">
                      {product.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors line-clamp-1">
                    {product.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed mb-4 flex-1 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {product.features.map((feature, idx) => (
                      <span 
                        key={idx}
                        className="text-xs bg-gray-100 text-gray-700 px-3 py-1.5 rounded-full font-medium border border-gray-200/60"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <button 
                  onClick={scrollToContact}
                  className="group/btn w-full bg-gradient-to-r from-gray-100 to-gray-100 hover:from-blue-50 hover:to-blue-100 text-gray-700 hover:text-blue-700 font-semibold py-3 px-2 rounded-xl  hover:border-blue-300/60 transition-all duration-300 flex items-center justify-center gap-3 hover:gap-4 hover:shadow-lg">
                    <span>Explore Product</span>
                    <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Hover Glow Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-blue-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>

       





      </div>

  
  
       
    </section>
  );
}