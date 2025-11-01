import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Wrench,
  Cpu,
  Code,
  Zap,
  Microscope,
  Building,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
} from "lucide-react";

const labs = [
  {
    title: "Civil Engineering Laboratory",
    desc: "Advanced facilities for testing materials, transportation, environment, and structures with precision instruments.",
    icon: Building,
    color: "from-blue-500 to-cyan-600",
    points: [
      "Transportation Engineering Lab",
      "Automobile Engineering Lab",
      "Fluid Mechanics Lab",
      "Environmental Engineering Lab",
      "Structural Engineering Lab",
      "Fluid Mechanics & Hydraulics Lab",
      "Surveying Lab",
    ],
  },
  {
    title: "Mechanical Engineering Laboratory",
    desc: "Facilities for thermal, strength of materials, and automation studies with cutting-edge equipment.",
    icon: Wrench,
    color: "from-emerald-500 to-green-600",
    points: [
      "Thermodynamics Lab",
      "Heat & Mass Transfer Lab",
      "Automobile & Powertrain Lab",
      "CNC Controller Lab",
      "Smart Manufacturing Lab",
    ],
  },
  {
    title: "Electrical & Electronics Laboratory",
    desc: "Testing and design labs for power, embedded systems, and communication with advanced instrumentation.",
    icon: Zap,
    color: "from-violet-500 to-purple-600",
    points: [
      "Basic Electrical Engineering Lab",
      "Control Systems Lab",
      "Embedded Systems Lab",
      "Analog & Digital Electronics Lab",
      "Communication Systems Lab",
    ],
  },
  {
    title: "Electronics Engineering Laboratory",
    desc: "Testing and design labs for power, embedded systems, and communication with advanced instrumentation.",
    icon: Zap,
    color: "from-indigo-500 to-blue-600",
    points: [
      "Basic Electronics Lab",
      "Analog Electronics Lab",
      "Digital Electronics Lab",
      "VLSI Design Lab",
      "Communication Systems Lab",
      "Microprocessor & Microcontroller Lab",
    ],
  },
  {
    title: "Computer Science & Robotics Laboratory",
    desc: "AI, IoT, and robotic research facilities for modern computing and automation technologies.",
    icon: Code,
    color: "from-orange-500 to-red-600",
    points: [
      "Programming & Data Structures Lab",
      "IoT & Embedded Systems Lab",
      "Aerial Robotics Lab",
      "Soft Robotics Lab",
      "Autonomous Vehicles Lab",
    ],
  },
  {
    title: "Industrial Automation Laboratory",
    desc: "Smart automation, PLC/SCADA, and mechatronics facilities for industry 4.0 applications.",
    icon: Cpu,
    color: "from-purple-500 to-pink-600",
    points: [
      "Industrial PLC/SCADA Lab",
      "Mechatronics Lab",
      "Additive Manufacturing Lab",
      "Product Design & Validation Lab",
      "Power and Energy Lab",
    ],
  },
  {
    title: "Automotive Laboratory",
    desc: "The Automotive Laboratory provides hands-on training in vehicle dynamics.",
    icon: Cpu,
    color: "from-amber-500 to-orange-600",
    points: [
      "Powertrain Labs",
      "Chassis & Transmission Lab",
      "Autotronics Lab",
      "HVAC and Thermal Lab",
      "EV systems Lab",
    ],
  },
  {
    title: "Robotic Laboratory",
    desc: "The Robotic Laboratory focuses on automation, control, and intelligent robot design for industrial and research applications.",
    icon: Cpu,
    color: "from-teal-500 to-cyan-600",
    points: [
      "Soft Robotics Lab",
      "Aerial Robotics Lab",
      "Autonomous Vehicles Lab",
      "Human–Robot Interaction Lab",
      "Motion Planning and Control Lab",
      "Perception and Computer Vision Lab",
    ],
  },
];

const product = [
  { img: "/public/leth.webp" },
  { img: "/public/bering.webp" },
  { img: "/public/low-voltage.webp" },
  { img: "/public/ctpt.webp" },
  { img: "/public/lpg.webp" },
  { img: "/public/B1.webp" },
  { img: "/public/lpg-wave.webp" },
  { img: "/public/monta.webp" },
  { img: "/public/welding.webp" },
  { img: "/public/rotary.webp" },
  { img: "/public/dust.webp" },
  { img: "/public/gear.webp" },
  { img: "/public/vector-car.webp" },
  { img: "/public/wind.webp" },
];

const  lab = [
    { img: "/public/Metravi.jpg" },
    { img: "/public/Metravi-2.webp" },
    { img: "/public/mechanical.webp" },
    { img: "/public/computer.webp" },
    { img: "/public/civil-soil.webp" },
      { img: "/ratio electrical.webp" },
          { img: "/public/Metravi.jpg" },
    { img: "/public/Metravi-2.webp" },
    { img: "/public/mechanical.webp" },
    { img: "/public/computer.webp" },
    { img: "/public/civil-soil.webp" },
      { img: "/ratio electrical.webp" },
          { img: "/public/Metravi.jpg" },
    { img: "/public/Metravi-2.webp" },
    { img: "/public/mechanical.webp" },
    { img: "/public/computer.webp" },
    { img: "/public/civil-soil.webp" },
      { img: "/ratio electrical.webp" },
]

export default function Laboratory() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [expandedIndex, setExpandedIndex] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const totalSlides = Math.ceil(labs.length / 3);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      handleNextSlide();
    }, 2000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, totalSlides]);

  const handleNextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
    setTimeout(() => setIsTransitioning(false), 500);
    setIsAutoPlaying(false);
  };

  const handlePrevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
    setTimeout(() => setIsTransitioning(false), 500);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index) => {
    if (isTransitioning || index === currentSlide) return;
    setIsTransitioning(true);
    setCurrentSlide(index);
    setTimeout(() => setIsTransitioning(false), 500);
    setIsAutoPlaying(false);
  };

  const getCurrentLabs = () => {
    const startIndex = currentSlide * 3;
    return labs.slice(startIndex, startIndex + 3);
  };

  // Function to scroll to contact section
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
  };

  return (
    <section id="laboratory"  className="w-full py-20 lg:py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 animate-pulse"></div>
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-blue-100/50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-blue-200/50">
            <Microscope className="w-4 h-4" />
            <span>Laboratory Solutions</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-gray-900 to-blue-800 bg-clip-text text-transparent mb-4">
            Advanced Laboratory
            <span className="block text-3xl md:text-5xl font-semibold text-gray-700 mt-2">
              Equipment & Facilities
            </span>
          </h2>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed font-medium">
            Discover precision instruments and experimental setups trusted by universities,
            research institutions, and engineering professionals worldwide.
          </p>

          <div className="flex flex-wrap justify-center gap-8 md:gap-12 mt-12">
            {[
              { number: "8+", label: "Lab Types" },
              { number: "200+", label: "Instruments" },
              { number: "100+", label: "Institutions" },
              { number: "24/7", label: "Support" },
            ].map((stat, index) => (
              <div key={index} className="text-center hover:scale-110 transition-all">
                <div className="text-2xl md:text-3xl font-bold bg-gradient-to-br from-blue-600 to-blue-800 bg-clip-text text-transparent">
                  {stat.number}
                </div>
                <div className="text-sm text-gray-500 font-medium mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel */}
        <div className="relative">
          <button
            onClick={handlePrevSlide}
            disabled={isTransitioning}
            className="absolute left-[-100px] top-1/2 transform -translate-y-1/2 -translate-x-4 z-20 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full shadow-2xl border border-gray-200/60 flex items-center justify-center hover:bg-white hover:scale-110 active:scale-95 transition-all group"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700 group-hover:text-blue-600" />
          </button>

          <button
            onClick={handleNextSlide}
            disabled={isTransitioning}
            className="absolute right-[-100px] top-1/2 transform -translate-y-1/2 translate-x-4 z-20 w-12 h-12 bg-white/80 backdrop-blur-sm rounded-full shadow-2xl border border-gray-200/60 flex items-center justify-center hover:bg-white hover:scale-110 active:scale-95 transition-all group"
          >
            <ChevronRight className="w-6 h-6 text-gray-700 group-hover:text-blue-600" />
          </button>

          <div
            className={`grid md:grid-cols-3 gap-8 transition-all duration-500 ${
              isTransitioning ? "opacity-80" : "opacity-100"
            }`}
          >
            {getCurrentLabs().map((lab, index) => {
              const globalIndex = currentSlide * 3 + index;
              const expanded = expandedIndex === globalIndex;
              const isHovered = hoveredCard === globalIndex;

              return (
                <div
                  key={globalIndex}
                  className="group relative"
                  onMouseEnter={() => setHoveredCard(globalIndex)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <div className="bg-white rounded-xl overflow-hidden border border-gray-200/60 transform hover:scale-[1.02] transition-all duration-500 h-full flex flex-col hover:shadow-xl">
                    <div
                      className={`relative h-32 bg-gradient-to-br ${lab.color} overflow-hidden transition-all duration-500`}
                    >
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-4 right-4 w-12 h-12 bg-white rounded-full"></div>
                        <div className="absolute bottom-4 left-4 w-8 h-8 bg-white rounded-full"></div>
                      </div>

                      <div className="relative z-10 h-full flex items-center justify-center">
                        <div
                          className={`p-4 rounded-2xl bg-white/20 backdrop-blur-sm border border-white/30 transform transition-all ${
                            isHovered ? "scale-110 rotate-12" : "scale-100"
                          }`}
                        >
                          <lab.icon className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col">
                      <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                        {lab.title}
                      </h3>

                      <p className="text-gray-600 text-sm leading-relaxed mb-4 flex-1">
                        {lab.desc}
                      </p>

                      <div className="space-y-2 mb-6">
                        {(expanded ? lab.points : lab.points.slice(0, 3)).map((point, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-500" />
                            <span className="text-sm text-gray-600 font-medium line-clamp-1">
                              {point}
                            </span>
                          </div>
                        ))}

                        {lab.points.length > 3 && (
                          <button
                            onClick={() =>
                              setExpandedIndex(expanded ? null : globalIndex)
                            }
                            className="text-xs text-blue-600 font-medium pl-6 hover:underline"
                          >
                            {expanded
                              ? "Show less"
                              : `+${lab.points.length - 3} more facilities`}
                          </button>
                        )}
                      </div>

                      <button 
                        onClick={scrollToContact}
                        className="group/btn w-full bg-gradient-to-r from-gray-50 to-gray-100 hover:from-blue-50 hover:to-blue-100 text-gray-700 hover:text-blue-700 font-semibold py-3 px-4 rounded-xl border border-gray-300/60 hover:border-blue-300/60 transition-all flex items-center justify-center gap-2 text-sm active:scale-95"
                      >
                        <span>Explore Laboratory</span>
                        <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                      </button>
                    </div>

                    <div
                      className={`absolute inset-0 rounded-xl bg-gradient-to-br ${lab.color} opacity-0 group-hover:opacity-5 transition-opacity pointer-events-none`}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center items-center gap-3 mt-8">
            {Array.from({ length: totalSlides }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                disabled={isTransitioning}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide
                    ? "bg-blue-600 w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Product Scroll */}
        <div className="relative rounded-xl w-full h-90 mt-10 bg-white flex items-center justify-center overflow-hidden">
          <motion.div
            className="flex gap-6 will-change-transform"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              duration: 100,
              ease: "linear",
            }}
          >
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="flex gap-6">
                {product.map((p, idx) => (
                  <div
                    key={`${setIndex}-${idx}`}
                    className="min-w-[220px] h-[220px] bg-gray-50 rounded-xl flex flex-col items-center justify-between p-2"
                  >
                    <img
                      src={p.img}
                      alt=""
                      className="w-full h-[200px] mix-blend-multiply object-cover rounded-lg"
                    />
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>

  <div className="relative rounded-xl w-full h-90  bg-white flex items-center justify-center overflow-hidden">
          <motion.div
            className="flex gap-6 will-change-transform"
            animate={{ x: ["-50%", "-0%"] }}
            transition={{
              repeat: Infinity,
              duration: 100,
              ease: "linear",
            }}
          >
            {[...Array(2)].map((_, setIndex) => (
              <div key={setIndex} className="flex gap-6">
                {lab.map((p, idx) => (
                  <div
                    key={`${setIndex}-${idx}`}
                    className="min-w-[220px] h-[220px] bg-gray-50 rounded-xl flex flex-col items-center justify-between p-2"
                  >
                    <img
                      src={p.img}
                      alt=""
                      className="w-full h-[200px] mix-blend-multiply object-cover rounded-lg"
                    />
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>


      </div>
    </section>
  );
}