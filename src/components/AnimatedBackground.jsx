import React, { useEffect, useState } from "react";
import "./animatedbg.css";

const AnimatedBackground = ({ images = [], interval = 8000 }) => {
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <div className="animated-bg">
      {images.map((img, index) => (
        <div
          key={index}
          className={`bg-slide ${index === bgIndex ? "active" : ""}`}
          style={{ backgroundImage: `url(${img})` }}
        />
      ))}
    </div>
  );
};

export default AnimatedBackground;
