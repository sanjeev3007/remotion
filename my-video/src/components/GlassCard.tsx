import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const GlassCard: React.FC<{
  title: string;
  subtitle?: string;
  color: string;
  delay?: number;
  width?: number;
  height?: number;
  children?: React.ReactNode;
}> = ({
  title,
  subtitle,
  color,
  delay = 0,
  width = 700,
  height = 500,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const animationFrame = Math.max(0, frame - delay);

  const scale = spring({
    fps,
    frame: animationFrame,
    config: { damping: 14, stiffness: 100 },
  });

  const opacity = interpolate(animationFrame, [0, 15], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Floating effect
  const yOffset = Math.sin(frame / 20) * 10;

  return (
    <div
      style={{
        width,
        height,
        padding: "40px",
        borderRadius: "24px",
        backgroundColor: "rgba(255, 255, 255, 0.8)",
        backdropFilter: "blur(40px)",
        WebkitBackdropFilter: "blur(40px)",
        border: "1px solid rgba(255, 255, 255, 1)",
        boxShadow: `0 30px 60px rgba(0,0,0,0.08), inset 0 0 20px rgba(255,255,255,0.5)`,
        transform: `scale(${scale}) translateY(${yOffset}px)`,
        opacity,
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Inter', sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "20%",
          width: "60%",
          height: "4px",
          background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
          opacity: 0.8,
        }}
      />
      
      <h2
        style={{
          color: "#1F2937",
          fontSize: "48px",
          fontWeight: 800,
          margin: 0,
          marginBottom: subtitle ? "10px" : "30px",
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            color: "#6B7280",
            fontSize: "24px",
            fontWeight: 500,
            margin: 0,
            marginBottom: "40px",
          }}
        >
          {subtitle}
        </p>
      )}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>{children}</div>
    </div>
  );
};
