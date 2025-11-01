import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios"; // ⚡ make sure installed: npm install axios

function Login() {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 🔹 Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 🔹 Handle login form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // ✅ Call backend login API
      const res = await axios.post("http://localhost:5000/admin/login", {
        email: formData.email,
        password: formData.password,
      });

      // ✅ Extract token from backend response
      const { token } = res.data;

      if (!token) {
        throw new Error("No token received from server");
      }

      // ✅ Save token to localStorage with the SAME key used in Signup/AddBlog
      localStorage.setItem("token", token);

    
      navigate("/admindas"); // redirect to AddBlog after success
    } catch (err) {
      console.error("Login error:", err);
      setError(
        err.response?.data?.message ||
          "Invalid credentials. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-sm bg-black/50 z-50">
      {/* Centered Card */}
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative animate-fadeIn">
        {/* Close Button */}
        <button
          onClick={() => navigate("/")}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>

        {/* Logo / Heading */}
        <div className="text-center mb-6">
          <img
            src="/logodone.png"
            alt="Elevation Logo"
            className="w-16 h-16 mx-auto mb-2"
          />
          <h2 className="text-2xl font-bold text-gray-800">Welcome Back</h2>
          <p className="text-gray-500 text-sm">Sign in to your account</p>
        </div>

        {/* Error Message */}
        {error && (
          <p className="text-red-600 bg-red-50 border border-red-200 p-2 mb-4 rounded-md text-center">
            {error}
          </p>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label
              htmlFor="email"
              className="block text-gray-700 text-sm font-medium mb-2"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <label
                htmlFor="password"
                className="block text-gray-700 text-sm font-medium"
              >
                Password
              </label>
              <a
                href="#"
                className="text-sm text-orange-600 hover:text-orange-700"
              >
                Forgot password?
              </a>
            </div>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full bg-orange-600 text-white py-2 px-4 rounded-lg font-semibold transition duration-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 ${
              loading
                ? "opacity-70 cursor-not-allowed"
                : "hover:bg-orange-700"
            }`}
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>

          {/* Register Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-700 text-sm">
              Don’t have an account?{" "}
              <button
                onClick={() => navigate("/register")}
                type="button"
                className="text-orange-600 hover:text-orange-700 font-medium"
              >
                Create Account
              </button>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;
