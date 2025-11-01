import React, { useEffect, useState, useRef } from 'react';
import { motion } from "framer-motion";
import {
  Zap,
  Building2,
  Hammer,
  FlaskConical,
  Fuel,
  Shield,
  GraduationCap,
  Train,
  ArrowRight,
  Sparkles,
  Target,
  Globe,
  Users,
  ChevronRight
} from 'lucide-react';

export default function IndustriesSection() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);


  function useCountUp(end, start = 0, duration = 2000, trigger = false) {
  const [count, setCount] = useState(start);

  useEffect(() => {
    if (!trigger) return;
    let startTime;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * (end - start) + start));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [end, start, duration, trigger]);

  return count;
}


  const industries = [
    {
      icon: Zap,
      title: 'Power Generation',
      description: 'Components for thermal, hydro, and renewable energy plants.',
      color: 'from-amber-500 to-orange-600',
      stats: '500+ Projects',
      features: ['Thermal Plants', 'Hydro Power', 'Renewable Energy']
    },
    {
      icon: Building2,
      title: 'Cement Industry',
      description: 'Durable parts for cement manufacturing and processing.',
      color: 'from-stone-500 to-stone-700',
      stats: '200+ Facilities',
      features: ['Manufacturing', 'Processing', 'Quality Control']
    },
    {
      icon: Hammer,
      title: 'Steel & Metal',
      description: 'Heavy-duty equipment for steel production and metallurgy.',
      color: 'from-slate-600 to-slate-800',
      stats: '300+ Plants',
      features: ['Production Lines', 'Metallurgy', 'Heavy Equipment']
    },
    {
      icon: FlaskConical,
      title: 'Chemical Processing',
      description: 'Corrosion-resistant components for chemical plants.',
      color: 'from-emerald-500 to-green-600',
      stats: '150+ Plants',
      features: ['Corrosion Resistant', 'Safety Certified', 'Precision Tools']
    },
    {
      icon: Fuel,
      title: 'Oil & Gas',
      description: 'Specialized equipment for petroleum and natural gas sectors.',
      color: 'from-blue-600 to-blue-800',
      stats: '100+ Rigs',
      features: ['Petroleum', 'Natural Gas', 'Offshore']
    },
    {
      icon: Shield,
      title: 'Defence',
      description: 'High-grade components for defence and security applications.',
      color: 'from-rose-600 to-red-800',
      stats: 'Classified Projects',
      features: ['Security Grade', 'Military Spec', 'Classified']
    },
    {
      icon: GraduationCap,
      title: 'Educational Institutions',
      description: 'Laboratory equipment and scientific instruments for schools.',
      color: 'from-violet-500 to-purple-700',
      stats: '1000+ Institutions',
      features: ['Laboratory Tools', 'Scientific Instruments', 'Training']
    },
    {
      icon: Train,
      title: 'Railway Systems',
      description: 'Reliable spare parts for railway infrastructure and rolling stock.',
      color: 'from-indigo-500 to-indigo-700',
      stats: '50+ Networks',
      features: ['Infrastructure', 'Rolling Stock', 'Maintenance']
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



  
    const product = [
    {img: "/public/rail.webp" },
    { img: "/public/railway.webp" },
    { img: "/public/tagore.webp" },
    {  img: "/public/mediacl.webp" },
    { img: "/public/adina.webp" },
    { img: "/public/iso.webp" },
    {  img: "/public/kanpur.webp" },
    {  img: "/public/rkdf.webp" },
    {  img: "/public/cipet.webp" },
      {img: "/public/rail.webp" },
    { img: "/public/railway.webp" },
    { img: "/public/tagore.webp" },
    {  img: "/public/mediacl.webp" },
    { img: "/public/adina.webp" },
    { img: "/public/iso.webp" },
    {  img: "/public/kanpur.webp" },
    {  img: "/public/rkdf.webp" },
    {  img: "/public/cipet.webp" },
      {img: "/public/rail.webp" },
    { img: "/public/railway.webp" },
    { img: "/public/tagore.webp" },
    {  img: "/public/mediacl.webp" },
    { img: "/public/adina.webp" },
    { img: "/public/iso.webp" },
    {  img: "/public/kanpur.webp" },
    {  img: "/public/rkdf.webp" },
    {  img: "/public/cipet.webp" },
  ];


  const DeaLer = [
     {img: "/public/rail.webp" },
  ]






  return (
    <section id="industries" className="py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-blue-100/50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-blue-200/50">
            <Globe className="w-4 h-4" />
            <span>Global Industries</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-gray-900 to-blue-800 bg-clip-text text-transparent mb-4">
            Trusted Across Multiple  Sectors
            <span className="block text-3xl md:text-5xl font-semibold text-gray-700 mt-2">
            
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-xl mx-auto leading-relaxed font-medium mb-8">
            We provide specialized solutions tailored to the unique needs of diverse 
            industries worldwide with proven expertise.
          </p>

          {/* Stats Bar */}
         {/* Stats Bar */}
<div className="flex flex-wrap justify-center gap-8 md:gap-12 mt-12">
  {[
    { value: 20, suffix: '+', label: 'Years Experience' },
    { value: 50, suffix: '+', label: 'Countries Served' },
    { value: 1000, suffix: '+', label: 'Projects Completed' },
    { value: 99, suffix: '%', label: 'Client Satisfaction' }
  ].map((stat, index) => {
    const count = useCountUp(stat.value, 0, 1500, isVisible);
    return (
      <div key={index} className="text-center">
        <div className="text-2xl md:text-4xl font-bold bg-clip-text text-[#06426c]">
          {count}{stat.suffix}
        </div>
        <div className="text-lg text-gray-500 font-medium mt-1">
          {stat.label}
        </div>
      </div>
    );
  })}
</div>

        </div>

        {/* Industry Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {industries.map((industry, index) => (
            <div
              key={index}
              style={{ transitionDelay: `${index * 100}ms` }}
              className={`group relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              onMouseEnter={() => setHoveredCard(index)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Card */}
              <div className="bg-white rounded-xl overflow-hidden  hover:shadow-2xl border border-gray-200/60 transform hover:scale-[1.02] transition-all duration-500 h-full flex flex-col">
                
                {/* Header with Gradient */}
                <div className={`relative h-32 bg-gradient-to-br ${industry.color} overflow-hidden`}>
                  {/* Pattern Overlay */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-2 right-2 w-12 h-12 bg-white rounded-full"></div>
                    <div className="absolute bottom-2 left-2 w-8 h-8 bg-white rounded-full"></div>
                  </div>
                  
                  {/* Icon */}
                  <div className="relative z-10 h-full flex items-center justify-center">
                    <div className={`p-3 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 transform transition-all duration-500 ${
                      hoveredCard === index ? 'scale-110 rotate-12' : 'scale-100'
                    }`}>
                      <industry.icon className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  
                  {/* Stats Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-white/20 backdrop-blur-sm text-white/90 text-xs px-2.5 py-1 rounded-full border border-white/30 font-medium">
                      {industry.stats}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors line-clamp-1">
                    {industry.title}
                  </h3>
                  
                  <p className="text-gray-600 text-sm font-semibold leading-relaxed mb-4 flex-1">
                    {industry.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-6">
                    {industry.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${industry.color}`}></div>
                        <span className="text-sm text-gray-500 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Learn More Button */}
                  <button
                  onClick={scrollToContact}
                   className="group/btn w-full bg-gradient-to-r from-blue-100 to-gray-200 hover:from-blue-50 hover:to-blue-100 text-gray-700 hover:text-blue-700 font-semibold py-3 px-4 rounded-xl  transition-all duration-300 flex items-center justify-center gap-2 text-sm">
                    <span>Explore Solutions</span>
                    <ChevronRight className="w-4 h-4 transform group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${industry.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced Call to Action */}
        <div
          className={`relative transition-all duration-1000 delay-500 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 rounded-xl p-12 text-center relative overflow-hidden border border-blue-500/20 shadow-2xl">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-blue-400 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-400 rounded-full blur-3xl"></div>
            </div>
            
            {/* Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.02] bg-[length:50px_50px] bg-[linear-gradient(to_right,gray_1px,transparent_1px),linear-gradient(to_bottom,gray_1px,transparent_1px)]"></div>

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-white/90 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-white/20">
                <Target className="w-4 h-4" />
                <span>Custom Solutions</span>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Don't See Your Industry?
              </h3>
              
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto leading-relaxed font-medium">
                We collaborate with a wide spectrum of sectors worldwide. 
                Let's discuss your specific requirements and craft tailored solutions.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <button
                  onClick={() => {
                    const element = document.querySelector('#contact');
                    if (element) element.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="group/cta bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-lg px-8 py-3 rounded-2xl shadow-2xl shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 transform hover:scale-105 flex items-center gap-3"
                >
                  <Users className="w-5 h-5" />
                  <span>Get Custom Quote</span>
                  <ArrowRight className="w-5 h-5 transform group-hover/cta:translate-x-1 transition-transform" />
                </button>
                
                <button className="group/border bg-transparent hover:bg-white/10 text-white font-semibold text-lg px-8 py-3 rounded-2xl border-2 border-white/30 hover:border-white/50 transition-all duration-300 flex items-center gap-3 backdrop-blur-sm">
                  <span>View Case Studies</span>
                  <ChevronRight className="w-5 h-5 transform group-hover/border:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>
{/* Partner / Clients Section */}
<div className="relative w-full h-56 mt-20 bg-white flex flex-col items-center justify-center overflow-hidden">

  {/* Heading */}
  <h1 className="text-4xl md:text-5xl font-bold text-[#06426c] mb-10 text-center">
    Who We Work <span className="text-blue-600">With.</span>
  </h1>

  {/* Infinite scroll container */}
  <motion.div
    className="flex gap-6 will-change-transform"
    animate={{ x: ["-50%", "0%"] }}
    transition={{
      repeat: Infinity,
      duration: 60,
      ease: "linear",
    }}
  >
    {/* Duplicate sets for seamless loop */}
    {[...Array(2)].map((_, setIndex) => (
      <div key={setIndex} className="flex gap-6">
        {product.map((p, idx) => (
          <div
            key={`${setIndex}-${idx}`}
            className="min-w-[200px] h-[150px] bg-white rounded-xl flex items-center justify-center p-3 overflow-hidden"
          >
            <img
              src={p.img}
              alt={p.name || "partner logo"}
              className="w-[130px] h-[140px] object-contain"
            />
          </div>
        ))}
      </div>
    ))}
  </motion.div>
</div>


      </div>





    </section>
  );
}