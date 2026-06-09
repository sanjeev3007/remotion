import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { StickyNote } from "../components/StickyNote";
import { FlowNode } from "../components/FlowNode";

export const Scene3LLMExplanation: React.FC = () => {
  const frame = useCurrentFrame();

  const arrowOpacity1 = interpolate(frame, [60, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const arrowOpacity2 = interpolate(frame, [120, 130], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const arrowOpacity3 = interpolate(frame, [180, 190], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const bottomTextOpacity = interpolate(frame, [240, 260], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  const Arrow = ({ opacity }: { opacity: number }) => (
    <div style={{ opacity, fontSize: "40px", margin: "10px 0", color: "#1F2937", textAlign: "center" }}>
      ↓
    </div>
  );

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", gap: "80px", alignItems: "center" }}>

        <StickyNote
          title="LLM = The Engine"
          subtitle="Powerful, but you steer everything"
          color="#F8E8A6"
          rotation={-3}
          width={500}
          height={600}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "20px" }}>
            <FlowNode label="Prompt" delay={30} color="#E85D75" />
            <Arrow opacity={arrowOpacity1} />
            <FlowNode label="Response" delay={90} color="#1F2937" />
            <Arrow opacity={arrowOpacity2} />
            <FlowNode label="Prompt Again" delay={150} color="#E85D75" />
            <Arrow opacity={arrowOpacity3} />
            <FlowNode label="Response Again" delay={210} color="#1F2937" />
          </div>

          <div
            style={{
              marginTop: "40px",
              textAlign: "center",
              fontSize: "24px",
              fontWeight: 600,
              color: "#1F2937",
              opacity: bottomTextOpacity,
            }}
          >
            "You must decide every next step"
          </div>
        </StickyNote>

      </div>
    </AbsoluteFill>
  );
};
