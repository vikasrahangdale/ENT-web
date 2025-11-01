import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AddBlog() {
  const navigate = useNavigate();
  const [token, setToken] = useState(null);
  const [blog, setBlog] = useState({
    title: "",
    excerpt: "",
    content: "",
    image: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ✅ On mount → read token from localStorage
  useEffect(() => {
    const storedToken = localStorage.getItem("token");
    if (!storedToken) {
      alert("Please login as admin first!");
      navigate("/login");
    } else {
      setToken(storedToken);
    }
  }, [navigate]);

  // ✅ Blog submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    if (!token) {
      alert("❌ No token found. Please login again.");
      navigate("/login");
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/admin/blogs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`, // ✅ Send token for admin verification
        },
        body: JSON.stringify(blog),
      });

      if (res.ok) {
        alert("✅ Blog added successfully!");
        setBlog({ title: "", excerpt: "", content: "", image: "" });
        navigate("/blog");
      } else {
        const data = await res.json();
        alert("❌ Failed to add blog: " + data.message);
      }
    } catch (err) {
      console.error(err);
      alert("❌ Something went wrong!");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header with cute illustration */}
        <div className="text-center mb-8">
          
          <h1 className="text-4xl font-bold bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent">
            Share Your Story 
          </h1>
          <p className="text-gray-600 mt-2 max-w-md mx-auto">
            Write something amazing that will inspire others!
          </p>
        </div>

        {/* Blog Form */}
        <div className="bg-white rounded-3xl  p-8 border border-orange-100">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div className="relative">
              <label className="block text-gray-700 font-semibold mb-2 text-lg">
                <span className="flex items-center">
                  <svg 
                    className="w-5 h-5 text-orange-500 mr-2" 
                    fill="currentColor" 
                    viewBox="0 0 20 20" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      fillRule="evenodd" 
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" 
                      clipRule="evenodd" 
                    />
                  </svg>
                  Blog Title
                </span>
              </label>
              <input
                type="text"
                name="title"
                value={blog.title}
                onChange={(e) => setBlog({ ...blog, title: e.target.value })}
                placeholder="Give your blog a catchy title..."
                className="w-full border-2 border-orange-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent transition-all duration-300 bg-orange-50"
                required
              />
              <div className="absolute right-4 top-12">
                <svg 
                  className="w-5 h-5 text-orange-400" 
                  fill="currentColor" 
                  viewBox="0 0 20 20" 
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path 
                    fillRule="evenodd" 
                    d="M18 13V5a2 2 0 00-2-2H4a2 2 0 00-2 2v8a2 2 0 002 2h3l3 3 3-3h3a2 2 0 002-2zM7 8a1 1 0 012 0v1a1 1 0 11-2 0V8zm2 4a1 1 0 100-2 1 1 0 000 2z" 
                    clipRule="evenodd" 
                  />
                </svg>
              </div>
            </div>

            {/* Excerpt */}
            <div className="relative">
              <label className="block text-gray-700 font-semibold mb-2 text-lg">
                <span className="flex items-center">
                  <svg 
                    className="w-5 h-5 text-amber-500 mr-2" 
                    fill="currentColor" 
                    viewBox="0 0 20 20" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      fillRule="evenodd" 
                      d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zM7 8H5v2h2V8zm2 0h2v2H9V8zm6 0h-2v2h2V8z" 
                      clipRule="evenodd" 
                    />
                  </svg>
                  Short Description
                </span>
              </label>
              <textarea
                name="excerpt"
                value={blog.excerpt}
                onChange={(e) => setBlog({ ...blog, excerpt: e.target.value })}
                placeholder="Write a short, enticing summary to grab readers' attention..."
                className="w-full border-2 border-amber-100 rounded-2xl px-5 py-4 h-28 focus:outline-none focus:ring-2 focus:ring-amber-300 focus:border-transparent transition-all duration-300 bg-amber-50 resize-none"
                required
              ></textarea>
            </div>

            {/* Content */}
            <div className="relative">
              <label className="block text-gray-700 font-semibold mb-2 text-lg">
                <span className="flex items-center">
                  <svg 
                    className="w-5 h-5 text-orange-400 mr-2" 
                    fill="currentColor" 
                    viewBox="0 0 20 20" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      fillRule="evenodd" 
                      d="M18 3a1 1 0 00-1.447-.894L8.763 6H5a3 3 0 000 6h.28l1.771 5.316A1 1 0 008 18h1a1 1 0 001-1v-4.382l6.553 3.276A1 1 0 0018 15V3z" 
                      clipRule="evenodd" 
                    />
                  </svg>
                  Blog Content
                </span>
              </label>
              <textarea
                name="content"
                value={blog.content}
                onChange={(e) => setBlog({ ...blog, content: e.target.value })}
                placeholder="Pour your heart out! Write your full blog content here..."
                className="w-full border-2 border-orange-100 rounded-2xl px-5 py-4 h-40 focus:outline-none focus:ring-2 focus:ring-orange-300 focus:border-transparent transition-all duration-300 bg-orange-50 resize-none"
              ></textarea>
            </div>

            {/* Image URL */}
            <div className="relative">
              <label className="block text-gray-700 font-semibold mb-2 text-lg">
                <span className="flex items-center">
                  <svg 
                    className="w-5 h-5 text-yellow-500 mr-2" 
                    fill="currentColor" 
                    viewBox="0 0 20 20" 
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path 
                      fillRule="evenodd" 
                      d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" 
                      clipRule="evenodd" 
                    />
                  </svg>
                  Image URL
                </span>
              </label>
              <input
                type="text"
                name="image"
                value={blog.image}
                onChange={(e) => setBlog({ ...blog, image: e.target.value })}
                placeholder="Add a beautiful image URL to make your blog stand out..."
                className="w-full border-2 border-yellow-100 rounded-2xl px-5 py-4 focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:border-transparent transition-all duration-300 bg-yellow-50"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 px-6 rounded-2xl font-bold text-lg shadow-lg transition-all duration-300 flex items-center justify-center ${
                  isSubmitting 
                    ? "bg-gray-400 cursor-not-allowed" 
                    : "bg-gradient-to-r from-orange-500 to-amber-600 hover:from-orange-600 hover:to-amber-700 transform hover:-translate-y-1 text-white"
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg 
                      className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" 
                      xmlns="http://www.w3.org/2000/svg" 
                      fill="none" 
                      viewBox="0 0 24 24"
                    >
                      <circle 
                        className="opacity-25" 
                        cx="12" 
                        cy="12" 
                        r="10" 
                        stroke="currentColor" 
                        strokeWidth="4"
                      ></circle>
                      <path 
                        className="opacity-75" 
                        fill="currentColor" 
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Publishing...
                  </>
                ) : (
                  <>
                    <svg 
                      className="w-6 h-6 mr-2" 
                      fill="currentColor" 
                      viewBox="0 0 20 20" 
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path 
                        fillRule="evenodd" 
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" 
                        clipRule="evenodd" 
                      />
                    </svg>
                    Publish Your Blog 
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        {/* Cute decorative elements */}
        <div className="absolute top-20 left-10 w-16 h-16 bg-orange-200 rounded-full opacity-30"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 bg-amber-200 rounded-full opacity-30"></div>
        <div className="absolute top-1/3 right-16 w-12 h-12 bg-yellow-200 rounded-full opacity-40"></div>
      </div>
    </div>
  );
}