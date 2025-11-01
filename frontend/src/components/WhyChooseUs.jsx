import React, { useEffect, useRef, useState } from 'react';
import { Clock, CheckCircle, Globe2, TrendingUp, Shield, Award, Users, Zap } from 'lucide-react';

export default function WhyChooseUs() {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredFeature, setHoveredFeature] = useState(null);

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

  const features = [
    {
      icon: Clock,
      title: 'Fast Delivery & Global Reach',
      description: 'We understand that time is critical in industrial operations. Our streamlined logistics ensure your parts arrive exactly when you need them.',
      stats: '98% On-Time',
      color: 'from-blue-500 to-cyan-600',
      delay: '150ms'
    },
{
  icon: CheckCircle,
  title: 'Extensive Inventory',
  description: 'We maintain a vast and diverse inventory covering multiple industries, ensuring instant availability and faster order fulfillment. From raw materials to finished goods, our global stock network keeps your supply chain moving without delays.',
  stats: '100% Certified',
  color: 'from-emerald-500 to-green-600',
  delay: '300ms'
}
,
   {
  icon: Globe2,
  title: 'Exceptional Customer Support',
  description: 'Our dedicated support team ensures smooth communication across time zones, providing quick assistance and real-time updates for every shipment. From documentation to delivery, we’re with you at every step to ensure a seamless global trading experience.',
  stats: '24/7 Assistance',
  color: 'from-violet-500 to-purple-600',
  delay: '450ms'
}
,
  {
  icon: TrendingUp,
  title: 'Competitive Prices',
  description: 'Through direct partnerships with global manufacturers and optimized logistics, we offer the best market rates without compromising on quality. Our efficient supply chain ensures you always get maximum value for your investment.',
  stats: '500+ Clients',
  color: 'from-orange-500 to-red-600',
  delay: '600ms'
}


  ];

  const stats = [
    {
      number: '10+',
      label: 'Years of Excellence',
      icon: Award,
      color: 'from-blue-500 to-blue-600',
      suffix: ''
    },
    {
      number: '500+',
      label: 'Satisfied Clients',
      icon: Users,
      color: 'from-emerald-500 to-emerald-600',
      suffix: ''
    },
    {
      number: '1000+',
      label: 'Products Delivered',
      icon: Zap,
      color: 'from-violet-500 to-violet-600',
      suffix: ''
    },
    {
      number: '99',
      label: 'Client Satisfaction',
      icon: Shield,
      color: 'from-orange-500 to-orange-600',
      suffix: '%'
    }
  ];

  return (
    <section  id="whychoose"  className="py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden" ref={ref}>
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-violet-200/20 rounded-full blur-3xl"></div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className={`text-center mb-20 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="inline-flex items-center gap-2 bg-blue-100/50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-blue-200/50">
            <Award className="w-4 h-4" />
            <span>Why Choose Us</span>
          </div>
          
          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-gray-900 to-blue-800 bg-clip-text text-transparent mb-4">
            Your Success Is Our Priority
            <span className="block text-3xl md:text-3xl font-semibold text-gray-700 mt-2">
              
            </span>
          </h2>
          
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-medium">
          At ELEVATION TECHNOLOGIES, we are your trusted partner for high-quality
spare parts, ensuring reliable performance and longevity for your equipment.
With a wide range of products and a commitment to timely delivery, we
provide solutions that keep your operations running smoothly without
interruptions.

          </p>
        </div>

        {/* Features Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-20">
          {features.map((feature, index) => (
            <div
              key={index}
              style={{ transitionDelay: feature.delay }}
              className={`group relative transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              onMouseEnter={() => setHoveredFeature(index)}
              onMouseLeave={() => setHoveredFeature(null)}
            >
              {/* Feature Card */}
              <div className="bg-white rounded-xl overflow-hidden  border border-gray-200/60 transform hover:scale-[1.02] transition-all duration-500 h-full">
                <div className="p-8">
                  <div className="flex items-start gap-6">
                    {/* Icon Container */}
                    <div className={`relative flex-shrink-0 transition-all duration-500 ${
                      hoveredFeature === index ? 'scale-110' : 'scale-100'
                    }`}>
                      <div className={`w-20 h-20 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                        <feature.icon className="w-10 h-10 text-white" />
                      </div>
                      
                      {/* Floating Stat Badge */}
                      <div className="absolute -top-2 -right-2 bg-white border border-gray-200/80 text-gray-700 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                        {feature.stats}
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-gray-800 transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed font-medium">
                        {feature.description}
                      </p>
                    </div>
                  </div>

                  {/* Progress Bar Effect */}
                 <div className="mt-6 relative">
  {/* Outer Track */}
  <div className="w-full bg-gray-200/40 rounded-full h-2 overflow-hidden">
    {/* Inner Gradient Fill */}
    <div
      className={`h-2 rounded-full bg-gradient-to-r ${feature.color} shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all duration-1000 ease-out ${
        isVisible ? 'w-full' : 'w-0'
      }`}
      style={{ transitionDelay: feature.delay }}
    ></div>
  </div>
</div>

                </div>

                {/* Hover Glow Effect */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}></div>
              </div>
            </div>
          ))}
        </div>

      

      
      </div>
    </section>
  );
}