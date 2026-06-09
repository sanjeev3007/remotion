import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const LightBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const rotation = interpolate(frame, [0, 1800], [0, 360]);
  const floatY = Math.sin(frame / 30) * 40;
  const floatX = Math.cos(frame / 40) * 50;

  return (
    <AbsoluteFill style={{ backgroundColor: "#FAFAFA", overflow: "hidden" }}>
      {/* Animated Soft Blue Glow */}
      <div
        style={{
          position: "absolute",
          width: "800px",
          height: "800px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, rgba(255,255,255,0) 70%)",
          top: "-100px",
          left: "-100px",
          filter: "blur(60px)",
          transform: `translate(${floatX}px, ${floatY}px) rotate(${rotation}deg)`,
        }}
      />
      {/* Animated Soft Green Glow */}
      <div
        style={{
          position: "absolute",
          width: "900px",
          height: "900px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(16,185,129,0.15) 0%, rgba(255,255,255,0) 70%)",
          bottom: "-200px",
          right: "-100px",
          filter: "blur(80px)",
          transform: `translate(${-floatX}px, ${-floatY}px) rotate(${-rotation}deg)`,
        }}
      />
      {/* Subtle Light Grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(0,0,0,0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,0,0,0.02) 1px, transparent 1px)
          `,
          backgroundSize: "80px 80px",
        }}
      />
    </AbsoluteFill>
  );
};
