"use client";
import { Canvas, useThree } from "@react-three/fiber";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Model from "./Model";

gsap.registerPlugin(ScrollTrigger);

function CameraController() {
  const { camera } = useThree();

  useEffect(() => {
    // Scroll animation
    gsap.to(camera.position, {
      z: 2,
      scrollTrigger: {
        trigger: ".section-two",
        start: "top center",
        end: "bottom center",
        scrub: true,
      },
    });

    gsap.to(camera.position, {
      x: 2,
      scrollTrigger: {
        trigger: ".section-three",
        start: "top center",
        end: "bottom center",
        scrub: true,
      },
    });

  }, [camera]);

  return null;
}

export default function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
      <ambientLight intensity={1} />
      <directionalLight position={[2, 2, 5]} />

      <Model />
      <CameraController />
    </Canvas>
  );
}