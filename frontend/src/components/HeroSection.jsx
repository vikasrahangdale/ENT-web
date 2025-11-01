import React, { useEffect, useState } from "react";
import { ArrowRight, Globe, Zap } from "lucide-react";
import AboutSection from "./AboutSection";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* ✅ Background Image */}
      <img
        src="https://images.unsplash.com/photo-1700114339471-9e90a155d4b7?ixlib=rb-4.1.0&auto=format&fit=crop&q=80&w=1600"
        alt="Background"
        className="absolute w-full h-full object-cover"
      />

      {/* ✅ Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary via-slate-800 to-primary opacity-90"></div>

      {/* ✅ Subtle Colored Glows */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-20 left-10 w-56 sm:w-72 h-56 sm:h-72 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-72 sm:w-96 h-72 sm:h-96 bg-orange-400 rounded-full blur-3xl"></div>
      </div>

      {/* ✅ Main Content */}
      <div
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 py-24 sm:py-32 text-center transition-all duration-1000 ${
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-10"
        }`}
      >
        <div className="space-y-4 sm:space-y-6">
          {/* Tagline */}
          <div
            className={`inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 transition-all duration-1000 ${
              isVisible ? "opacity-100 scale-100" : "opacity-0 scale-90"
            }`}
          >
            <Globe className="w-4 h-4 text-white" />
            <span className="text-white text-sm sm:text-base">
              Global Import-Export Solutions
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight">
            Your Global Partner for
            <span className="block text-white">
              Industrial & Educational Solutions
            </span>
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed px-2">
            Supplying high-quality industrial spare parts, power generation
            components, defence equipment, automobile spares, and laboratory
            equipment worldwide.
          </p>

          {/* ✅ Buttons */}
         <div className="flex flex-wrap justify-center items-center gap-6 pt-8">
  <button
    onClick={() => scrollToSection("#products")}
    className="relative overflow-hidden px-8 py-3 rounded-lg font-semibold text-lg shadow-xl flex items-center space-x-2 cursor-pointer
     bg-white text-black group transition-all duration-500"
  >
    <span className="absolute bottom-0 left-0 w-full h-0 bg-orange-600 transition-all duration-500 ease-out group-hover:h-full"></span>
    <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
      Explore Products
    </span>
    <ArrowRight className="relative z-10 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white" />
  </button>

  <button
    onClick={() => scrollToSection("#contact")}
    className="relative overflow-hidden px-8 py-3 rounded-lg font-semibold text-lg flex items-center justify-center cursor-pointer
     bg-white text-black group transition-all duration-500"
  >
    <span className="absolute bottom-0 left-0 w-full h-0 bg-orange-600 transition-all duration-500 ease-out group-hover:h-full"></span>
    <span className="relative z-10 transition-colors duration-300 group-hover:text-white">
      Contact Us
    </span>
  </button>
</div>


          {/* ✅ Stats Section */}
          <div
            className={`grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-12 sm:pt-16 max-w-4xl mx-auto transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            {[
              { icon: Globe, label: "Global Reach", value: "20+ Countries" },
              { icon: Zap, label: "Fast Delivery", value: "On-Time" },
              { icon: Globe, label: "Quality", value: "Assured" },
              { icon: Zap, label: "Experience", value: "10+ Years" },
            ].map((item, index) => (
              <div
                key={index}
                style={{ transitionDelay: `${index * 150}ms` }}
                className="glass-effect p-4 sm:p-6 rounded-xl text-center cursor-pointer hover:bg-white/20 transition-all duration-700"
              >
                <item.icon className="w-6 h-6 sm:w-8 sm:h-8 text-white mx-auto mb-2" />
                <p className="text-lg sm:text-2xl font-bold text-white">{item.value}</p>
                <p className="text-xs sm:text-sm text-gray-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ✅ Scroll Indicator */}
      <div className="absolute bottom-6 sm:bottom-10 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <svg
          className="w-8 h-8 sm:w-10 sm:h-10"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>

    </section>
  );
}
