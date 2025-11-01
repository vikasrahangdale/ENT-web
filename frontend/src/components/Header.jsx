import React, { useState, useEffect } from "react";
import { Menu, X, Phone, Mail, LogIn } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // ✅ Scroll listener
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ✅ All menu items
  const menuItems = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Products", href: "#products" },
    { name: "Industries", href: "#industries" },
    { name: "Laboratory", href: "#laboratory" },
    { name: "Contact", href: "#contact" },

    { name: "Blog", href: "/blog" },
  ];

  // ✅ Scroll to section
  const scrollToSection = (href) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMobileMenuOpen(false);
    }
  };

  // ✅ Menu click handler
  const handleMenuClick = (item) => {
    if (item.name === "Blog") {
      navigate("/blog");
      setIsMobileMenuOpen(false);
    } else if (item.name === "Home") {
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => scrollToSection("#home"), 200);
      } else {
        scrollToSection("#home");
      }
    } else {
      if (location.pathname !== "/") {
        navigate("/");
        setTimeout(() => scrollToSection(item.href), 300);
      } else {
        scrollToSection(item.href);
      }
    }
  };

  // ✅ Pages that always need white header
  const alwaysWhitePages = ["/blog", "/login", "/admindas"];
  const isWhitePage = alwaysWhitePages.includes(location.pathname);

  // ✅ Header appearance logic
  const headerStyle =
    isWhitePage || isScrolled || isMobileMenuOpen
      ? "bg-white  py-3"
      : "bg-transparent py-4";

  const textColor =
    isWhitePage || isScrolled || isMobileMenuOpen
      ? "text-black"
      : "text-white";

  const subTextColor =
    isWhitePage || isScrolled || isMobileMenuOpen
      ? "text-gray-600"
      : "text-gray-300";

  const underlineColor =
    isWhitePage || isScrolled ? "bg-orange-600" : "bg-white";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${headerStyle}`}
    >
      <div className="max-w-7xl mx-auto px-1 lg:px-0">
        <div className="flex items-center justify-between">
          {/* ✅ Logo */}
          <div
            className="flex items-center space-x-3 cursor-pointer hover:scale-[1.02] transition-transform duration-200"
            onClick={() => handleMenuClick({ name: "Home", href: "#home" })}
          >
            <div className="w-15 h-15 rounded-full overflow-hidden flex items-center justify-center bg-transparent">
              <img
                src="/logodone.png"
                alt="Elevation Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h1
                className={`text-lg lg:text-xl font-bold leading-tight ${textColor}`}
              >
                ELEVATION & TECHNOLOGY
              </h1>
              <p className={`text-xs ${subTextColor}`}>SERVICES</p>
            </div>
          </div>

          {/* ✅ Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleMenuClick(item)}
                className={`relative text-md cursor-pointer font-medium transition-colors duration-300 group ${textColor}`}
              >
                {item.name}
                <span
                  className={`absolute left-0 bottom-[-4px] w-0 h-[3px] ${underlineColor} transition-all duration-300 group-hover:w-full`}
                ></span>
              </button>
            ))}
          </nav>

          {/* ✅ Contact + Login */}
          <div className="hidden lg:flex items-center space-x-6">
            <a
              href="tel:+917415773083"
              className={`flex items-center space-x-2 text-sm transition-colors duration-300 ${
                isWhitePage || isScrolled
                  ? "text-gray-700 hover:text-orange-600"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              <Phone className="w-4 h-4" />
              <span className="font-semibold">+91 7415773083</span>
            </a>

            <button
              onClick={() => navigate("/login")}
              className={`flex items-center hidden space-x-2 text-sm font-semibold border px-3 py-1.5 rounded-md transition-all duration-300 ${
                isWhitePage || isScrolled
                  ? "text-black border-gray-400 hover:bg-orange-600 hover:text-white hover:border-orange-600"
                  : "text-white border-white hover:bg-white hover:text-orange-600"
              }`}
            >
              <LogIn className="w-4 h-4 " />
              <span>Login</span>
            </button>

          </div>

          {/* ✅ Mobile Menu Toggle */}
          <button
            className={`lg:hidden transition-colors duration-300 ${textColor}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* ✅ Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            isMobileMenuOpen
              ? "max-h-[500px] opacity-100 mt-4 pb-4 bg-white"
              : "max-h-0 opacity-0"
          }`}
        >
          <div className="space-y-3">
            {menuItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleMenuClick(item)}
                className="block w-full text-left text-gray-800 hover:text-orange-600 transition-colors py-2 cursor-pointer font-medium"
              >
                {item.name}
              </button>
            ))}

            {/* ✅ Login Button (Mobile) */}
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                navigate("/login");
              }}
              className="w-full text-left text-gray-800 hover:text-orange-600 transition-colors py-2 font-medium flex items-center space-x-2"
            >
              <LogIn className="w-4 h-4" />
              <span>Login</span>
            </button>
          </div>

          {/* ✅ Contact Info */}
          <div className="pt-4 space-y-2 border-t border-gray-200 mt-2">
            <a
              href="tel:+917415773083"
              className="flex items-center space-x-2 text-sm text-gray-700 hover:text-orange-600 transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span className="font-semibold">+91 7415773083</span>
            </a>
            <a
              href="mailto:elevationtechnologyservices@gmail.com"
              className="flex items-center space-x-2 text-sm text-gray-700 hover:text-orange-600 transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span>elevationtechnologyservices@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
