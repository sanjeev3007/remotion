import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const Scene5RealExample: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleScale = spring({
    fps,
    frame: Math.max(0, frame - 10),
    config: { damping: 12 },
  });

  const dividerHeight = interpolate(frame, [30, 60], [0, 800], { extrapolateRight: "clamp" });

  const llmUserOpacity = interpolate(frame, [70, 90], [0, 1], { extrapolateRight: "clamp" });
  const llmTyping1 = interpolate(frame, [110, 130], [0, 1], { extrapolateRight: "clamp" });
  const llmTyping2 = interpolate(frame, [170, 190], [0, 1], { extrapolateRight: "clamp" });
  const llmTyping3 = interpolate(frame, [230, 250], [0, 1], { extrapolateRight: "clamp" });

  const agentUserOpacity = interpolate(frame, [80, 100], [0, 1], { extrapolateRight: "clamp" });
  const agentAction1 = interpolate(frame, [140, 160], [0, 1], { extrapolateRight: "clamp" });
  const agentAction2 = interpolate(frame, [180, 200], [0, 1], { extrapolateRight: "clamp" });
  const agentAction3 = interpolate(frame, [220, 240], [0, 1], { extrapolateRight: "clamp" });
  const agentAction4 = interpolate(frame, [260, 280], [0, 1], { extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ padding: "40px", fontFamily: "'Inter', sans-serif" }}>
      <h2
        style={{
          fontSize: "60px",
          color: "#1F2937",
          textAlign: "center",
          fontWeight: 800,
          margin: 0,
          marginBottom: "40px",
          transform: `scale(${titleScale})`,
        }}
      >
        Real Example
      </h2>

      <div style={{ display: "flex", flex: 1, position: "relative" }}>
        {/* Left Side: LLM */}
        <div style={{ flex: 1, padding: "40px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <h3 style={{ fontSize: "40px", color: "#F59E0B", marginBottom: "40px" }}>LLM</h3>

          <div style={{ opacity: llmUserOpacity, backgroundColor: "white", padding: "20px", borderRadius: "12px", border: "2px solid #E5E7EB", width: "80%", marginBottom: "20px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}>
            <div style={{ fontWeight: "bold", color: "#1F2937", marginBottom: "10px" }}>User:</div>
            <div style={{ fontSize: "24px" }}>"Research AI startups"</div>
          </div>

          <div style={{ opacity: llmTyping1, fontSize: "24px", color: "#6B7280", fontStyle: "italic", marginBottom: "20px" }}>
            *User reads response*
          </div>

          <div style={{ opacity: llmTyping2, backgroundColor: "white", padding: "20px", borderRadius: "12px", border: "2px solid #E5E7EB", width: "80%", marginBottom: "20px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}>
            <div style={{ fontWeight: "bold", color: "#1F2937", marginBottom: "10px" }}>User:</div>
            <div style={{ fontSize: "24px" }}>"Now summarize them"</div>
          </div>

          <div style={{ opacity: llmTyping3, backgroundColor: "white", padding: "20px", borderRadius: "12px", border: "2px solid #E5E7EB", width: "80%", marginBottom: "20px", boxShadow: "0 4px 6px rgba(0,0,0,0.05)" }}>
            <div style={{ fontWeight: "bold", color: "#1F2937", marginBottom: "10px" }}>User:</div>
            <div style={{ fontSize: "24px" }}>"Put it in a table format"</div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: "4px", backgroundColor: "#E5E7EB", height: `${dividerHeight}px`, borderRadius: "2px" }} />

        {/* Right Side: Agent */}
        <div style={{ flex: 1, padding: "40px", display: "flex", flexDirection: "column", alignItems: "center" }}>
          <h3 style={{ fontSize: "40px", color: "#10B981", marginBottom: "40px" }}>AI Agent</h3>

          <div style={{ opacity: agentUserOpacity, backgroundColor: "white", padding: "20px", borderRadius: "12px", border: "2px solid #10B981", width: "80%", marginBottom: "40px", boxShadow: "0 4px 12px rgba(16, 185, 129, 0.2)" }}>
            <div style={{ fontWeight: "bold", color: "#10B981", marginBottom: "10px" }}>User:</div>
            <div style={{ fontSize: "24px", fontWeight: 500 }}>"Find top AI startups and create a report"</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "20px", width: "60%" }}>
            <div style={{ opacity: agentAction1, display: "flex", alignItems: "center", gap: "20px", fontSize: "24px", color: "#4B8BF5", backgroundColor: "rgba(75, 139, 245, 0.1)", padding: "15px", borderRadius: "8px" }}>
              <span>🔍</span> Searches web
            </div>

            <div style={{ opacity: agentAction2, display: "flex", alignItems: "center", gap: "20px", fontSize: "24px", color: "#F59E0B", backgroundColor: "rgba(245, 158, 11, 0.1)", padding: "15px", borderRadius: "8px" }}>
              <span>📖</span> Reads pages
            </div>

            <div style={{ opacity: agentAction3, display: "flex", alignItems: "center", gap: "20px", fontSize: "24px", color: "#8B5CF6", backgroundColor: "rgba(139, 92, 246, 0.1)", padding: "15px", borderRadius: "8px" }}>
              <span>✍️</span> Summarizes
            </div>

            <div style={{ opacity: agentAction4, display: "flex", alignItems: "center", gap: "20px", fontSize: "24px", color: "#10B981", backgroundColor: "rgba(16, 185, 129, 0.1)", padding: "15px", borderRadius: "8px", fontWeight: "bold" }}>
              <span>✅</span> Creates report
            </div>
          </div>

        </div>
      </div>
    </AbsoluteFill>
  );
};
