import React, { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const moveCursor = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseEnter = (e) => {
      if (e.target.tagName.match(/^H[1-6]$/)) {
        setScale(1.5);
      }
    };

    const handleMouseLeave = (e) => {
      if (e.target.tagName.match(/^H[1-6]$/)) {
        setScale(1);
      }
    };

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseEnter);
    window.addEventListener("mouseout", handleMouseLeave);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseEnter);
      window.removeEventListener("mouseout", handleMouseLeave);
    };
  }, []);

  return (
    <div
      className="fixed top-0 left-0 pointer-events-none z-[100] transition-transform duration-150 ease-out"
      style={{
        transform: `translate(${position.x - 12}px, ${position.y - 10}px) scale(${scale})`,
      }}
    >
      {/* make it translucent so text shines through slightly */}
      <div className="w-8 h-8 rounded-full border border-black"></div>
    </div>
  );
}
