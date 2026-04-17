"use client"
import { useMemo } from "react";

export default function AmbientLayer() {
  const particles = useMemo(() =>
    Array.from({ length: 15 }, (_, i) => ({
      left: `${Math.random() * 100}%`,
      animationDuration: `${15 + Math.random() * 25}s`,
      animationDelay: `${Math.random() * 10}s`,
      opacity: 0.15 + Math.random() * 0.2,
      width: 1 + Math.random() * 2,
    }))
  , []);

  return (
    <div className="ambient-particles">
      {particles.map((p, i) => (
        <span key={i} style={{
          left: p.left,
          animationDuration: p.animationDuration,
          animationDelay: p.animationDelay,
          opacity: p.opacity,
          width: p.width,
          height: p.width,
          background: i % 3 === 0 ? "#d4af3730" : i % 3 === 1 ? "#6366f130" : "#8b5cf630",
        }}/>
      ))}
    </div>
  );
}
