import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Blog() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [expandedBlogs, setExpandedBlogs] = useState({});

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await axios.get("http://localhost:5000/admin/getblog");
        setBlogs(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load blogs. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, []);

  const toggleReadMore = (blogId) => {
    setExpandedBlogs(prev => ({
      ...prev,
      [blogId]: !prev[blogId]
    }));
  };

  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substring(0, maxLength) + '...';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-gray-600 font-semibold">Loading blogs...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="text-center bg-white p-8 rounded-2xl  max-w-md">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">⚠️</span>
          </div>
          <p className="text-red-600 text-lg font-semibold mb-4">{error}</p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
            Our <span className="text-orange-600">Blogs</span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover insightful articles, latest trends, and expert opinions
          </p>
        </div>

        {blogs.length === 0 ? (
          <div className="text-center bg-white rounded-2xl  p-12 max-w-2xl mx-auto">
            <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-4xl">📝</span>
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-3">No Blogs Yet</h3>
            <p className="text-gray-500 text-lg">
              We're working on creating amazing content for you. Stay tuned!
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            {blogs.map((blog) => {
              const isExpanded = expandedBlogs[blog._id];
              const shouldTruncate = blog.content.length > 150;
              const displayContent = isExpanded 
                ? blog.content 
                : truncateContent(blog.content);

              return (
                <div
                  key={blog._id}
                  className="bg-white rounded-2xl  overflow-hidden transition-all duration-300 border border-gray-100 hover:shadow-xl"
                >
                  <div className="flex flex-col lg:flex-row">
                    {/* Fixed Image Container */}
                    <div className="lg:w-2/5 flex-shrink-0">
                      <div className="h-80 lg:h-96 w-full"> {/* Fixed height container */}
                        {blog.image ? (
                          <img
                            src={blog.image}
                            alt={blog.title}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
                            <span className="text-6xl text-orange-300">📝</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Content Section - This part expands */}
                    <div className="lg:w-3/5 p-6 lg:p-8 flex flex-col">
                      {/* Date */}
                      <div className="flex items-center mb-4">
                        <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm font-medium">
                          {new Date(blog.createdAt).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </span>
                      </div>
                      
                      {/* Title */}
                      <h2 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-4">
                        {blog.title}
                      </h2>

                      {/* Excerpt */}
                      <p className="text-gray-600 text-lg mb-4 font-medium">
                        {blog.excerpt}
                      </p>

                      {/* Content with fixed max height and scroll */}
                      <div className="flex-grow">
                        <div className={`prose prose-lg max-w-none text-gray-700 leading-relaxed ${
                          isExpanded ? '' : 'max-h-48 overflow-hidden'
                        }`}>
                          {displayContent.split('\n').map((paragraph, index) => (
                            paragraph.trim() && (
                              <p key={index} className="mb-4 text-gray-600 text-justify">
                                {paragraph}
                              </p>
                            )
                          ))}
                        </div>
                      </div>

                      {/* Read More Button */}
                      {shouldTruncate && (
                        <div className="mt-4 pt-4 border-t border-gray-100">
                          <button
                            onClick={() => toggleReadMore(blog._id)}
                            className="text-orange-600 hover:text-orange-700 font-semibold flex items-center gap-2 transition-colors duration-200"
                          >
                            {isExpanded ? (
                              <>
                                <span>Read Less</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                                </svg>
                              </>
                            ) : (
                              <>
                                <span>Read More</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                              </>
                            )}
                          </button>
                        </div>
                      )}

                      {/* Blog Metadata */}
                      <div className="mt-4 pt-4 border-t border-gray-100">
                        <div className="flex items-center text-sm text-gray-500">
                          <span>Posted on </span>
                          <span className="ml-1 font-medium text-orange-600">
                            {new Date(blog.createdAt).toLocaleDateString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}