import React from "react";
import { spring, useCurrentFrame, useVideoConfig, interpolate } from "remotion";

export const ComparisonTable: React.FC<{
  delay?: number;
}> = ({ delay = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const rows = [
    { llm: "Answers Questions", agent: "Completes Tasks" },
    { llm: "Single Response", agent: "Multi-Step Workflow" },
    { llm: "Manual", agent: "Autonomous" },
    { llm: "No Tool Use", agent: "Uses Tools" },
    { llm: "No Planning", agent: "Planning Loop" },
  ];

  return (
    <div
      style={{
        backgroundColor: "white",
        borderRadius: "8px",
        boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        overflow: "hidden",
        width: "800px",
        fontFamily: "'Inter', sans-serif",
        border: "2px solid #1F2937",
      }}
    >
      <div
        style={{
          display: "flex",
          backgroundColor: "#1F2937",
          color: "white",
          fontWeight: "bold",
          fontSize: "28px",
        }}
      >
        <div style={{ flex: 1, padding: "20px", borderRight: "2px solid white" }}>LLM</div>
        <div style={{ flex: 1, padding: "20px" }}>AI Agent</div>
      </div>
      {rows.map((row, index) => {
        const rowDelay = delay + 30 + index * 15;
        const animationFrame = Math.max(0, frame - rowDelay);
        
        const opacity = interpolate(animationFrame, [0, 10], [0, 1], {
          extrapolateRight: "clamp",
        });
        
        const translateY = spring({
          fps,
          frame: animationFrame,
          config: { damping: 12 },
        });
        const yOffset = interpolate(translateY, [0, 1], [20, 0]);

        return (
          <div
            key={index}
            style={{
              display: "flex",
              borderBottom: index === rows.length - 1 ? "none" : "1px solid #E5E7EB",
              fontSize: "24px",
              opacity,
              transform: `translateY(${yOffset}px)`,
            }}
          >
            <div style={{ flex: 1, padding: "20px", borderRight: "1px solid #E5E7EB", color: "#6B7280" }}>
              {row.llm}
            </div>
            <div style={{ flex: 1, padding: "20px", color: "#10B981", fontWeight: "bold" }}>
              {row.agent}
            </div>
          </div>
        );
      })}
    </div>
  );
};
