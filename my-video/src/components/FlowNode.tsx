import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";

export const FlowNode: React.FC<{
  label: string;
  delay?: number;
  isActive?: boolean;
  color?: string;
  type?: "box" | "circle";
}> = ({ label, delay = 0, isActive = true, color = "#1F2937", type = "box" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = spring({
    fps,
    frame: Math.max(0, frame - delay),
    config: {
      damping: 12,
      stiffness: 100,
    },
  });

  const isCircle = type === "circle";

  return (
    <div
      style={{
        transform: `scale(${scale})`,
        padding: isCircle ? "20px" : "15px 30px",
        border: `3px solid ${color}`,
        borderRadius: isCircle ? "50%" : "8px",
        backgroundColor: isActive ? color : "white",
        color: isActive ? "white" : color,
        fontSize: "24px",
        fontWeight: "bold",
        textAlign: "center",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        width: isCircle ? "80px" : "auto",
        height: isCircle ? "80px" : "auto",
      }}
    >
      {label}
    </div>
  );
};
