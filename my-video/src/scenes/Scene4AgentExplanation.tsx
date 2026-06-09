import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { StickyNote } from "../components/StickyNote";
import { FlowNode } from "../components/FlowNode";

export const Scene4AgentExplanation: React.FC = () => {
  const frame = useCurrentFrame();

  const arrowOpacity1 = interpolate(frame, [60, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const arrowOpacity2 = interpolate(frame, [120, 130], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const arrowOpacity3 = interpolate(frame, [180, 190], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const arrowOpacity4 = interpolate(frame, [240, 250], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const bottomTextOpacity = interpolate(frame, [300, 320], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const loopGlow = interpolate(Math.sin(frame / 10), [-1, 1], [0.3, 1]);

  const Arrow = ({ opacity }: { opacity: number }) => (
    <div style={{ opacity, fontSize: "40px", margin: "10px 0", color: "#1F2937", textAlign: "center" }}>
      ↓
    </div>
  );

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <StickyNote
        title="AI Agent = Self Driving Car"
        subtitle="LLM + Tools + Memory + Planning"
        color="#CFEBCF"
        rotation={2}
        width={600}
        height={750}
      >
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "10px" }}>
          <FlowNode label="Goal" delay={30} color="#10B981" />
          <Arrow opacity={arrowOpacity1} />

          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            padding: "20px",
            border: "3px dashed rgba(16, 185, 129, 0.5)",
            borderRadius: "12px",
            position: "relative",
            boxShadow: frame > 240 ? `0 0 20px rgba(16, 185, 129, ${loopGlow})` : "none",
            transition: "box-shadow 0.1s"
          }}>
            <FlowNode label="Planner" delay={90} color="#4B8BF5" />
            <Arrow opacity={arrowOpacity2} />

            <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
              <FlowNode label="LLM" delay={150} color="#F59E0B" type="circle" />
              <div style={{ opacity: arrowOpacity3, fontSize: "30px" }}>↔</div>
              <FlowNode label="Tools" delay={180} color="#E85D75" type="circle" />
            </div>

            {/* Feedback Loop indicator */}
            <div style={{
              position: "absolute",
              right: "-40px",
              top: "50%",
              transform: "translateY(-50%)",
              opacity: arrowOpacity4,
              fontSize: "40px",
              color: "#10B981",
              fontWeight: "bold",
            }}>
              ↺
            </div>
          </div>

          <Arrow opacity={arrowOpacity4} />
          <FlowNode label="Result" delay={250} color="#10B981" />
        </div>

        <div
          style={{
            marginTop: "30px",
            textAlign: "center",
            fontSize: "24px",
            fontWeight: 600,
            color: "#1F2937",
            opacity: bottomTextOpacity,
          }}
        >
          "It plans, acts, checks and improves automatically"
        </div>
      </StickyNote>
    </AbsoluteFill>
  );
};
