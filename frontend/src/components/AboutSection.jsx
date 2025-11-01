import React, { useEffect, useRef, useState } from 'react';
import { Target, Eye, Award, Users } from 'lucide-react';

export default function AboutSection() {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  // Simple Intersection Observer to trigger animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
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


  const values = [
    {
      icon: Target,
      title: 'Global Reach',
      description: 'Serving clients across 20+ countries with reliable logistics.',
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'Every product meets international quality standards.',
    },
    {
      icon: Eye,
      title: 'Timely Delivery',
      description: 'On-time delivery guaranteed for all your critical needs.',
    },
    {
      icon: Users,
      title: 'Reliable Performance',
      description: 'Trusted by industries worldwide for consistent excellence.',
    },
  ];

  return (
    <section id="about" className="py-20 lg:py-32 relative overflow-hidden" ref={ref}>
 
  
  {/* Content */}
  <div className="max-w-7xl mx-auto px-6 lg:px-20 relative z-10">
    {/* Heading Section */}
    <div
      className={`text-center mb-16 transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <span className="text-primary font-semibold text-sm uppercase tracking-wide">
        About Us
      </span>
      <h2 className="text-4xl md:text-5xl font-bold text-[#06426c] mt-4 mb-6">
        Building Global Partnerships
      </h2>
      <p className="text-lg text-textMuted max-w-3xl mx-auto leading-relaxed">
        ELEVATION & TECHNOLOGY SERVICES is a leading import-export company
        specializing in industrial spare parts, power generation components,
        defence equipment, automobile spares, railway components, and educational
        laboratory equipment.
      </p>
    </div>

    {/* Mission and Vision Section */}
    <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
      <div
        className={`space-y-6 transition-all duration-700 ${
          isInView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
        }`}
      >
        {/* Mission */}
        <div className="relative">
          <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-primary to-blue-600 rounded-full"></div>
          <div className="pl-8 mb-30">
            <h3 className="text-2xl font-bold text-secondary mb-3 flex items-center space-x-2">
              <Target className="w-6 h-6 text-[#06426c] " />
              <span className='text-[#06426c] '> Our Mission</span>
            </h3>
            <p className="text-textMuted leading-relaxed">
              To provide world-class industrial and educational solutions through
              reliable sourcing, quality assurance, and timely delivery. We bridge
              global supply chains to empower businesses and institutions.
            </p>
          </div>
        </div>

        {/* Vision */}
        <div className="relative">
          <div className="absolute -left-4 top-0 w-1 h-full bg-gradient-to-b from-primary to-blue-600 rounded-full"></div>
          <div className="pl-8">
            <h3 className="text-2xl font-bold text-secondary mb-3 flex items-center space-x-2">
              <Eye className="w-6 h-6 text-[#06426c] " />
              <span className='text-[#06426c] '>Our Vision</span>
            </h3>
            <p className="text-textMuted leading-relaxed">
              To be the most trusted global partner for industrial spare parts and
              educational equipment, recognized for our commitment to excellence,
              innovation, and customer satisfaction.
            </p>
          </div>
        </div>
      </div>

      {/* Stats */}

<div className={`relative transition-all duration-700 ${isInView ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
  <div className="relative rounded-2xl p-8 border border-white/30 ">
    <div className="grid grid-cols-2 gap-6">
      {[
        { value: 10, suffix: '+', label: 'Years Experience' },
        { value: 20, suffix: '+', label: 'Countries Served' },
        { value: 500, suffix: '+', label: 'Happy Clients' },
        { value: 100, suffix: '%', label: 'Quality Assured' },
      ].map((stat, index) => {
        const count = useCountUp(stat.value, 0, 1500, isInView);
        return (
          <div key={index} className="rounded-xl p-6 border border-white/40">
            <p className="text-6xl font-bold text-[#06426c] mb-2">
              {count}
              {stat.suffix}
            </p>
            <p className="text-sm text-textMuted">{stat.label}</p>
          </div>
        );
      })}
    </div>
  </div>
</div>



    </div>

    {/* Values Section */}
    <div
      className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 transition-all duration-700 ${
        isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      {values.map((value, index) => (
        <div
          key={index}
          className=" border border-white/30 rounded-xl p-6 text-center cursor-pointer transition-all group hover:-translate-y-2"
        >
          <div className="w-16 h-16 bg-[#06426c]  rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
            <value.icon className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-secondary mb-2">{value.title}</h3>
          <p className="text-textMuted text-sm leading-relaxed">
            {value.description}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>
  );
}
