import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export const GlowingNode: React.FC<{
  label?: string;
  icon?: React.ReactNode;
  delay?: number;
  color?: string;
  size?: number;
  isActive?: boolean;
}> = ({ label, icon, delay = 0, color = "#00F0FF", size = 80, isActive = true }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const animationFrame = Math.max(0, frame - delay);

  const scale = spring({
    fps,
    frame: animationFrame,
    config: { damping: 12, stiffness: 100 },
  });

  const pulse = isActive ? Math.sin(frame / 10) * 0.1 + 1 : 1;
  const finalScale = scale * pulse;

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", zIndex: 10 }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          backgroundColor: isActive ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.6)",
          border: `3px solid ${isActive ? color : "rgba(0,0,0,0.1)"}`,
          boxShadow: isActive ? `0 10px 25px ${color}40` : "0 4px 6px rgba(0,0,0,0.05)",
          transform: `scale(${finalScale})`,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontSize: size * 0.4,
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          transition: "all 0.3s ease",
        }}
      >
        {icon}
      </div>
      {label && (
        <div
          style={{
            color: isActive ? "#1F2937" : "#9CA3AF",
            fontSize: "20px",
            fontWeight: 700,
            transform: `scale(${scale})`,
            fontFamily: "'Inter', sans-serif",
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};
