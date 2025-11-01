import React, { useRef, useState, useEffect } from "react";
import emailjs from "emailjs-com";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Clock,
  MessageCircle,
  User,
  Building,
  Sparkles,
  Contact,
  Upload,
  X,
} from "lucide-react";
import Footer from "./Footer";

export default function ContactSection() {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    company: "",
    message: "",
  });
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Check file size (max 10MB)
      if (selectedFile.size > 10 * 1024 * 1024) {
        alert("File size too large! Please select a file smaller than 10MB.");
        return;
      }
      
      setFile(selectedFile);
      setFileName(selectedFile.name);
    }
  };

  const removeFile = () => {
    setFile(null);
    setFileName("");
    // Reset file input
    const fileInput = document.getElementById('file');
    if (fileInput) fileInput.value = '';
  };

 const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);

  try {
    // Convert file to Base64 (if user selected one)
    let base64File = "";
    const fileInput = document.getElementById("file");
    const file = fileInput?.files[0];

    if (file) {
      base64File = await toBase64(file);
    }

    await emailjs.send(
      "service_3flb1ho",
      "template_lx2emda",
      {
        name: formData.name,
        email: formData.email,
        contact: formData.contact,
        company: formData.company,
        message: formData.message,
        time: new Date().toLocaleString(),
        file: base64File ? "📎 File attached successfully." : "No file uploaded.",
      },
      "DWVzzflKieR9L43kR"
    );

    setIsSubmitted(true);
    setFormData({
      name: "",
      email: "",
      contact: "",
      company: "",
      message: "",
    });
    fileInput.value = ""; // Reset file input

    setTimeout(() => setIsSubmitted(false), 4000);
  } catch (error) {
    console.error("Email send error:", error);
    alert("❌ Something went wrong. Please try again later.");
  } finally {
    setIsLoading(false);
  }
};

// Helper function to convert file → Base64
const toBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};


  const contactInfo = [
    {
      icon: MapPin,
      title: "Our Location",
      content: "329, Kalpana Nagar, Piplani\nBhopal (M.P), India",
      color: "from-blue-500 to-cyan-600",
      link: null,
    },
    {
      icon: Phone,
      title: "Phone Number",
      content: "+91 7415773083",
      color: "from-emerald-500 to-green-600",
      link: "tel:+917415773083",
    },
    {
      icon: Mail,
      title: "Email Address",
      content: "elevationtechnologyservices@gmail.com",
      color: "from-violet-500 to-purple-600",
      link: "mailto:elevationtechnologyservices@gmail.com",
    },
  ];

  const businessHours = [
    { day: "Monday - Friday", time: "9:00 AM - 6:00 PM" },
    { day: "Saturday", time: "9:00 AM - 2:00 PM" },
    { day: "Sunday", time: "Closed" },
  ];

  return (
    <section
      id="contact"
      className="py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden"
      ref={ref}
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div
          className={`text-center mb-20 transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-blue-100/50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-blue-200/50">
            <MessageCircle className="w-4 h-4" />
            <span>Get In Touch</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-gray-900 to-blue-800 bg-clip-text text-transparent mb-4">
            Let's Build Something
            <span className="block text-3xl md:text-5xl font-semibold text-gray-700 mt-2">
              Great Together
            </span>
          </h2>

          <p className="text-lg text-gray-600 max-w-xl mx-auto leading-relaxed font-medium">
            Ready to partner with us? Reach out and let's discuss how we can
            support your business needs with innovative solutions.
          </p>
        </div>

        {/* Contact Info + Form */}
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Info */}
          <div
            className={`space-y-8 transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
            }`}
          >
            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  style={{ transitionDelay: `${index * 150}ms` }}
                  className="group relative"
                >
                  <div className="bg-white rounded-3xl p-6 border border-gray-200/60 transform hover:scale-[1.02] transition-all duration-500">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-14 h-14 bg-gradient-to-br ${item.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500`}
                      >
                        <item.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                          {item.title}
                        </h3>
                        {item.link ? (
                          <a
                            href={item.link}
                            className="text-gray-600 hover:text-gray-900 transition-colors break-words leading-relaxed font-medium"
                          >
                            {item.content}
                          </a>
                        ) : (
                          <p className="text-gray-600 leading-relaxed font-medium whitespace-pre-line">
                            {item.content}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Business Hours */}
            <div
              style={{ transitionDelay: "450ms" }}
              className="transition-all duration-1000"
            >
              <div className="bg-white rounded-3xl p-8 border border-gray-200/60">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center">
                    <Clock className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Business Hours
                  </h3>
                </div>

                <div className="space-y-4">
                  {businessHours.map((schedule, index) => (
                    <div
                      key={index}
                      className="flex justify-between items-center py-3 border-b border-gray-200/60 last:border-b-0"
                    >
                      <span className="text-gray-600 font-medium">
                        {schedule.day}
                      </span>
                      <span
                        className={`font-semibold ${
                          schedule.time === "Closed"
                            ? "text-red-500"
                            : "text-gray-900"
                        }`}
                      >
                        {schedule.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`transition-all duration-1000 ${
              isInView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
            }`}
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl p-8 border border-gray-200/60 relative overflow-hidden"
            >
              {/* Background Circles */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -translate-y-16 translate-x-16"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-500/5 rounded-full translate-y-12 -translate-x-12"></div>

              <div className="relative z-10 space-y-6">
                {/* Name */}
                <div className="relative">
                  <div className="flex items-center gap-2 mb-3">
                    <User className="w-4 h-4 text-gray-500" />
                    <label
                      htmlFor="name"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Full Name *
                    </label>
                  </div>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none transition-all duration-300 bg-gray-50/50 backdrop-blur-sm"
                    placeholder="John Doe"
                  />
                </div>

                {/* Email */}
                <div className="relative">
                  <div className="flex items-center gap-2 mb-3">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Email Address *
                    </label>
                  </div>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none transition-all duration-300 bg-gray-50/50 backdrop-blur-sm"
                    placeholder="john@example.com"
                  />
                </div>

                {/* Contact */}
                <div className="relative">
                  <div className="flex items-center gap-2 mb-3">
                    <Contact className="w-4 h-4 text-gray-500" />
                    <label
                      htmlFor="contact"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Contact Number *
                    </label>
                  </div>
                  <input
                    type="tel"
                    id="contact"
                    name="contact"
                    value={formData.contact}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none transition-all duration-300 bg-gray-50/50 backdrop-blur-sm"
                    placeholder="+91 1234567890"
                  />
                </div>

                {/* Company */}
                <div className="relative">
                  <div className="flex items-center gap-2 mb-3">
                    <Building className="w-4 h-4 text-gray-500" />
                    <label
                      htmlFor="company"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Company Name / Institute Name
                    </label>
                  </div>
                  <input
                    type="text"
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none transition-all duration-300 bg-gray-50/50 backdrop-blur-sm"
                    placeholder="Company name / Institute name"
                  />
                </div>

                {/* File Upload */}
                <div className="relative">
                  <div className="flex items-center gap-2 mb-3">
                    <Upload className="w-4 h-4 text-gray-500" />
                    <label
                      htmlFor="file"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Upload File (Optional)
                    </label>
                  </div>

                  <div className="space-y-3">
                    <input
                      type="file"
                      id="file"
                      name="file"
                      onChange={handleFileChange}
                      className="w-full px-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none transition-all duration-300 bg-gray-50/50 backdrop-blur-sm file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200"
                      accept=".pdf,.doc,.docx,.jpg,.jpeg,.png,.txt"
                    />
                    
                    {fileName && (
                      <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl border border-blue-200">
                        <span className="text-sm font-medium text-blue-700 truncate">
                          📎 {fileName}
                        </span>
                        <button
                          type="button"
                          onClick={removeFile}
                          className="p-1 hover:bg-blue-200 rounded-full transition-colors"
                        >
                          <X className="w-4 h-4 text-blue-600" />
                        </button>
                      </div>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-gray-500">
                    Supported formats: PDF, DOC, DOCX, JPG, PNG, TXT (Max 10MB)
                  </p>
                </div>

                {/* Message */}
                <div className="relative">
                  <div className="flex items-center gap-2 mb-3">
                    <MessageCircle className="w-4 h-4 text-gray-500" />
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-gray-700"
                    >
                      Message *
                    </label>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 outline-none transition-all duration-300 bg-gray-50/50 backdrop-blur-sm resize-none"
                    placeholder="Tell us about your requirements and how we can help..."
                  ></textarea>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading || isSubmitted}
                  className={`w-full py-4 px-6 rounded-2xl font-semibold text-lg shadow-xl flex items-center justify-center gap-3 transition-all duration-500 transform ${
                    isLoading || isSubmitted ? "scale-95" : "hover:scale-105"
                  } ${
                    isSubmitted
                      ? "bg-gradient-to-r from-emerald-500 to-green-600"
                      : isLoading
                      ? "bg-gradient-to-r from-gray-500 to-gray-600"
                      : "bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
                  } text-white disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Sending...</span>
                    </>
                  ) : isSubmitted ? (
                    <>
                      <Sparkles className="w-5 h-5" />
                      <span>Message Sent Successfully!</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                {/* Success Message */}
                {isSubmitted && (
                  <div className="text-center p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-700 font-semibold transition-all duration-500">
                    ✅ Thank you! We've received your message and will get back to you within 24 hours.
                  </div>
                )}

                {/* Debug Info (Remove in production) */}
                <div className="text-xs text-gray-400 text-center">
                  Form Status: {isLoading ? "Sending..." : isSubmitted ? "Sent!" : "Ready"}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}