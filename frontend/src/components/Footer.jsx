import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ArrowUp,
  Building2,
  Users,
  Calendar,
} from "lucide-react";

export default function Footer() {
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Industries", href: "#industries" },
    { name: "Why Choose Us", href: "#whychoose" },
    { name: "Contact", href: "#contact" },
  ];

  const services = [
    "Industrial Spare Parts",
    "Power Generation Components",
    "Defence Equipment",
    "Automobile Spares",
    "Railway Components",
    "Educational Lab Equipment",
  ];

  return (
    <footer className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 text-white relative overflow-hidden">
      {/* 🔹 Background Blur Effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-64 h-64 sm:w-80 sm:h-80 bg-blue-400 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 sm:w-80 sm:h-80 bg-emerald-400 rounded-full blur-3xl"></div>
      </div>

      {/* 🔹 Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* 🏢 Brand Section */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-14 h-14 rounded-xl overflow-hidden flex items-center justify-center">
                <img
                  src="/logodone.png"
                  alt="Elevation Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
                  ELEVATION & TECHNOLOGY
                </h3>
                <p className="text-blue-300 text-sm font-medium">SERVICES</p>
              </div>
            </div>

            <p className="text-blue-200 text-sm leading-relaxed mb-6 font-medium">
              Your trusted global partner for industrial spare parts, power
              generation components, defence equipment, and laboratory
              solutions.
            </p>

            {/* 🌍 Social Links */}
            <div className="flex space-x-3">
              {[
                {
                  name: "LinkedIn",
                  color: "hover:bg-blue-600",
                  icon: "ri-linkedin-fill",
                  link: "https://www.linkedin.com/company/108784617/admin/dashboard/",
                },
                {
                  name: "Twitter",
                  color: "hover:bg-sky-500",
                  icon: "ri-twitter-x-fill",
                  link: "https://twitter.com/yourhandle",
                },
                {
                  name: "Facebook",
                  color: "hover:bg-blue-500",
                  icon: "ri-facebook-fill",
                  link: "https://www.facebook.com/share/19QFJ97UY3/?mibextid=wwXIfr",
                },
                {
                  name: "Instagram",
                  color: "hover:bg-pink-600",
                  icon: "ri-instagram-line",
                  link: "https://www.instagram.com/researchlens?igsh=YWo5ZHRpZzZiYmlj&utm_source=qr",
                },
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-9 h-9 sm:w-10 sm:h-10 bg-white/10 rounded-xl flex items-center justify-center border border-white/20 transition-all duration-300 hover:scale-110 ${social.color}`}
                >
                  <i className={`${social.icon} text-lg sm:text-xl text-white`}></i>
                </a>
              ))}
            </div>
          </div>

          {/* 📚 Quick Links */}
          <div>
            <h4 className="text-base sm:text-lg font-bold mb-5 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-blue-400" />
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-blue-200 hover:text-white text-sm sm:text-base transition-all duration-300 flex items-center gap-2 group"
                  >
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full group-hover:bg-white"></div>
                    {link.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* 🧰 Services */}
          <div>
            <h4 className="text-base sm:text-lg font-bold mb-5 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-400" />
              Our Services
            </h4>
            <ul className="space-y-2">
              {services.map((service, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>
                  <span className="text-blue-200 text-sm sm:text-base">
                    {service}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* ☎️ Contact Info */}
          <div>
            <h4 className="text-base sm:text-lg font-bold mb-5 flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-400" />
              Contact Info
            </h4>
            <ul className="space-y-4">
              {/* Address */}
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-blue-600 rounded-xl flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <p className="text-blue-200 text-sm leading-relaxed">
                  329, Kalpana Nagar, Piplani,
                  <br />
                  Bhopal (M.P), India
                </p>
              </li>

              {/* Phone */}
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-emerald-600 rounded-xl flex items-center justify-center">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <a
                    href="tel:+917415773083"
                    className="text-blue-200 hover:text-white text-sm block"
                  >
                    +91 7415773083
                  </a>
                  <span className="text-blue-300 text-xs">Mon-Sat: 9AM–6PM</span>
                </div>
              </li>

              {/* Email */}
              <li className="flex items-start gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 bg-violet-600 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <a
                  href="mailto:elevationtechnologyservices@gmail.com"
                  className="text-blue-200 hover:text-white text-sm break-all"
                >
                  elevationtechnologyservices@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 🔹 Bottom Bar */}
        <div className="border-t border-white/20 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div>
            <p className="text-blue-300 text-sm">
              © 2025 ELEVATION & TECHNOLOGY SERVICES. All rights reserved.
            </p>
            <p className="text-blue-400 text-xs">
              Building Global Partnerships Since 2015
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-blue-300 text-sm">
              <Globe className="w-4 h-4 text-blue-400" />
              <span>Serving globally with excellence</span>
            </div>

            <button
              onClick={scrollToTop}
              className="w-10 h-10 sm:w-12 sm:h-12 bg-gradient-to-br from-blue-500 to-blue-700 hover:from-blue-600 hover:to-blue-800 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
