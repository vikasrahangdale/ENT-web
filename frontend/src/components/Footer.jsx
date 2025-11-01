import React from 'react';
import { Mail, Phone, MapPin, Globe, ArrowUp, Building2, Shield, Users, Calendar } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Products', href: '#products' },
    { name: 'Industries', href: '#industries' },
    { name: 'Why Choose Us', href: '#why-choose-us' },
    { name: 'Contact', href: '#contact' }
  ];

  const services = [
    'Industrial Spare Parts',
    'Power Generation Components',
    'Defence Equipment',
    'Automobile Spares',
    'Railway Components',
    'Educational Lab Equipment'
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-emerald-400 rounded-full blur-3xl"></div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl  mx-auto px-4 lg:px-8 py-10 relative z-10">
       

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center  gap-3 mb-6">
              
              
          <div className="w-15 h-15 rounded-xl overflow-hidden flex items-center justify-center bg-transparent">
  <img
    src="/logodone.png" 
    alt="Elevation Logo"
    className="w-full h-full object-contain"
  />
</div>


              <div>



                
                <h3 className="text-xl font-bold leading-tight bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                  ELEVATION & TECHNOLOGY
                </h3>
                <p className="text-blue-300 text-sm font-medium">SERVICES</p>
              </div>
            </div>
            <p className="text-blue-200 text-sm leading-relaxed mb-6 font-medium">
              Your trusted global partner for industrial spare parts, power generation
              components, defence equipment, and educational laboratory solutions.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-3">
              {[
                { name: 'LinkedIn', color: 'hover:bg-blue-600' },
                { name: 'Twitter', color: 'hover:bg-sky-500' },
                { name: 'Facebook', color: 'hover:bg-blue-500' },
                { name: 'Instagram', color: 'hover:bg-pink-600' }
              ].map((social, index) => (
                <button
                  key={index}
                  className={`w-10 h-10 bg-white/10 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/20 transition-all duration-300 hover:scale-110 ${social.color}`}
                >
                  <span className="text-white text-sm font-bold">{social.name[0]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-400" />
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-blue-200 hover:text-white transition-all duration-300 text-sm font-medium flex items-center gap-2 group hover:translate-x-1"
                  >
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full group-hover:bg-white transition-colors"></div>
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-400" />
              Our Services
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                  <span className="text-blue-200 text-sm font-medium">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className='w-90'>
            <h4 className="text-lg font-bold mb-6 text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" />
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <span className="text-blue-200 text-sm font-medium block leading-relaxed">
                    329, Kalpana Nagar, Piplani
                    <br />
                    Bhopal (M.P), India
                  </span>
                </div>
              </li>
              
              <li className="flex items-start gap-3 group">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <a
                    href="tel:+917415773083"
                    className="text-blue-200 hover:text-white transition-colors text-sm font-medium block"
                  >
                    +91 7415773083
                  </a>
                  <span className="text-blue-300 text-xs">Mon-Sat: 9AM-6PM</span>
                </div>
              </li>
              
              <li className="flex items-start gap-3 group">
                <div className="w-10 h-10 bg-gradient-to-br from-violet-500 to-violet-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div className=''>
                  <a
                    href="mailto:elevationtechnologyservices@gmail.com"
                    className="text-blue-200  hover:text-white transition-colors text-sm font-medium break-all"
                  >
                    elevationtechnologyservices@gmail.com
                  </a>
                </div>

              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/20 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            <div className="text-center lg:text-left">
              <p className="text-blue-300 text-sm font-medium">
                © 2025 ELEVATION & TECHNOLOGY SERVICES. All rights reserved.
              </p>
              <p className="text-blue-400 text-xs mt-1">
                Building Global Partnerships Since 2015
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 text-blue-300 text-sm font-medium">
                <Globe className="w-4 h-4 text-blue-400" />
                <span>Serving globally with excellence</span>
              </div>
              
              {/* Scroll to Top Button */}
              <button
                onClick={scrollToTop}
                className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-blue-500/25"
                aria-label="Scroll to top"
              >
                <ArrowUp className="w-5 h-5 text-white" />
              </button>
            </div>
          </div>
        </div>
      </div>

    
    </footer>
  );
}