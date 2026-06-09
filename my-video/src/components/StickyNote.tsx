import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const StickyNote: React.FC<{
  title: string;
  subtitle?: string;
  color: string;
  rotation?: number;
  width?: number;
  height?: number;
  delay?: number;
  children?: React.ReactNode;
}> = ({
  title,
  subtitle,
  color,
  rotation = -2,
  width = 600,
  height = 400,
  delay = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const animationFrame = Math.max(0, frame - delay);

  const scale = spring({
    fps,
    frame: animationFrame,
    config: {
      damping: 12,
      stiffness: 100,
    },
  });

  const opacity = interpolate(animationFrame, [0, 10], [0, 1], {
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        backgroundColor: color,
        width,
        height,
        padding: "40px",
        borderRadius: "4px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1), 0 1px 8px rgba(0,0,0,0.05)",
        transform: `scale(${scale}) rotate(${rotation}deg)`,
        opacity,
        display: "flex",
        flexDirection: "column",
        border: "1px solid rgba(0,0,0,0.05)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <h2
        style={{
          color: "#1F2937",
          fontSize: "42px",
          fontWeight: 800,
          margin: 0,
          marginBottom: subtitle ? "10px" : "30px",
          fontFamily: "'Inter', sans-serif",
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          style={{
            color: "#E85D75",
            fontSize: "28px",
            fontWeight: 500,
            margin: 0,
            marginBottom: "30px",
            fontStyle: "italic",
          }}
        >
          {subtitle}
        </p>
      )}
      <div style={{ flex: 1 }}>{children}</div>
    </div>
  );
};
