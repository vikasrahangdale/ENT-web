import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ProductSection from "./components/ProductSection";
import IndustriesSection from "./components/IndustriesSection";
import WhyChooseUs from "./components/WhyChooseUs";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";
import Laboratory from "./components/Laboratory";

// ✅ Import pages (modal components)
import Login from "./pages/Login";
import Register from "./pages/Register";
import Blog from "./pages/Blog";
import AdminDashboard from "./pages/AdminDashboard";

function AppContent() {
  const location = useLocation();
  const showBlur = location.pathname === "/login" || location.pathname === "/register";

  return (
    <div className={`min-h-screen bg-white relative ${showBlur ? "overflow-hidden" : ""}`}>
      {/* ✅ Background blur when modal open */}
      <div
        className={`transition-all duration-300 ${
          showBlur ? "blur-md brightness-75" : ""
        }`}
      >
        <Header />
  {location.pathname === "/blog" && <Blog />}
  {location.pathname === "/admindas" && <AdminDashboard />}

        <main>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <HeroSection />
                  <AboutSection />
                  <ProductSection />
                  <IndustriesSection />
                  <Laboratory />
                  <WhyChooseUs />
                  <ContactSection />
                </>
              }
            />
          </Routes>
        </main>

        <Footer />
      </div>

      {/* ✅ Modals overlay on top */}

      {location.pathname === "/login" && <Login />}
      {location.pathname === "/register" && <Register />}
     
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
