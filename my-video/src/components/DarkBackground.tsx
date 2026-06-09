import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const DarkBackground: React.FC = () => {
  const frame = useCurrentFrame();
  const rotation = interpolate(frame, [0, 1800], [0, 360]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0F19", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute", width: "150%", height: "150%", top: "-25%", left: "-25%",
          background: "radial-gradient(circle, rgba(16,185,129,0.05) 0%, rgba(11,15,25,1) 50%)",
          transform: `rotate(${rotation}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute", width: "600px", height: "600px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0,240,255,0.1) 0%, rgba(0,0,0,0) 70%)",
          top: "-200px", left: "-200px", filter: "blur(60px)",
        }}
      />
      <div
        style={{
          position: "absolute", width: "800px", height: "800px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,92,246,0.1) 0%, rgba(0,0,0,0) 70%)",
          bottom: "-300px", right: "-300px", filter: "blur(80px)",
        }}
      />
      <div
        style={{
          position: "absolute", inset: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />
    </AbsoluteFill>
  );
};
