"use client";
import { useEffect } from "react";
import gsap from "gsap";

export default function Overlay() {
  useEffect(() => {
    gsap.from(".hero-title", {
      y: 100,
      opacity: 0,
      duration: 1,
    });

    gsap.from(".hero-sub", {
      y: 50,
      opacity: 0,
      delay: 0.3,
    });
  }, []);

  return (
    <div className="overlay">
      <h1 className="hero-title">Axial Experience</h1>
      <p className="hero-sub">
        Real-time 3D interactive campaign
      </p>
      <button className="cta">Explore</button>
    </div>
  );
}