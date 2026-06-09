import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GlowingNode } from "../../components/GlowingNode";
import { UserIcon, BrainIcon, BarChartIcon, PenIcon, CheckIcon } from "../../components/Icons";
import { AnimatedPath } from "../../components/AnimatedPath";

export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Part 1: Standard LLM (0-75)
  const isPart1 = frame < 75;
  
  // Part 2: AI Agent (75-150)
  const agentScale = spring({ fps, frame: Math.max(0, frame - 75), config: { damping: 12, stiffness: 150 } });
  
  const title1Opacity = interpolate(frame, [0, 10, 65, 75], [0, 1, 1, 0]);
  const title2Opacity = interpolate(frame, [75, 85], [0, 1]);

  const pulse = Math.sin(frame / 5) * 0.1 + 1; // Gentle pulse for the lone worker

  // Node positions for the explosion
  const offset = interpolate(agentScale, [0, 1], [0, 150]);

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      
      {/* Title Container */}
      <div style={{ position: "absolute", top: "15%", textAlign: "center", width: "100%" }}>
        {isPart1 ? (
          <h1 style={{ fontSize: "100px", color: "#3B82F6", margin: 0, fontWeight: 900, letterSpacing: "-3px", opacity: title1Opacity, textShadow: "0 10px 30px rgba(59, 130, 246, 0.2)" }}>
            The Standard LLM
          </h1>
        ) : (
          <h1 style={{ fontSize: "120px", color: "#10B981", margin: 0, fontWeight: 900, letterSpacing: "-4px", opacity: title2Opacity, textShadow: "0 10px 40px rgba(16, 185, 129, 0.3)", transform: `scale(${agentScale})` }}>
            The AI Agent
          </h1>
        )}
      </div>

      {/* Central Visual */}
      <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)" }}>
        {isPart1 ? (
          // Part 1: Single Pulsing Node
          <div style={{ transform: `scale(${pulse})`, opacity: title1Opacity }}>
            <GlowingNode label="Single Worker" icon={<UserIcon size={80} />} color="#3B82F6" size={200} isActive={true} />
          </div>
        ) : (
          // Part 2: Explosive Agent Team
          <div style={{ position: "relative", width: "0px", height: "0px" }}>
            
            {/* Connection Lines */}
            {frame > 85 && (
              <div style={{ position: "absolute", top: -offset, left: -offset, width: offset * 2, height: offset * 2 }}>
                <AnimatedPath d={`M 0 0 L ${offset * 2} 0`} delay={85} color="#10B981" width={offset*2} height={offset*2} />
                <AnimatedPath d={`M ${offset * 2} 0 L ${offset * 2} ${offset * 2}`} delay={90} color="#10B981" width={offset*2} height={offset*2} />
                <AnimatedPath d={`M ${offset * 2} ${offset * 2} L 0 ${offset * 2}`} delay={95} color="#10B981" width={offset*2} height={offset*2} />
                <AnimatedPath d={`M 0 ${offset * 2} L 0 0`} delay={100} color="#10B981" width={offset*2} height={offset*2} />
              </div>
            )}

            <div style={{ position: "absolute", top: -offset, left: -offset, transform: "translate(-50%, -50%)" }}>
              <GlowingNode label="" icon={<BrainIcon size={50} />} color="#3B82F6" size={120} isActive={true} />
            </div>
            <div style={{ position: "absolute", top: -offset, left: offset, transform: "translate(-50%, -50%)" }}>
              <GlowingNode label="" icon={<BarChartIcon size={50} />} color="#F59E0B" size={120} isActive={true} />
            </div>
            <div style={{ position: "absolute", top: offset, left: offset, transform: "translate(-50%, -50%)" }}>
              <GlowingNode label="" icon={<CheckIcon size={50} />} color="#EF4444" size={120} isActive={true} />
            </div>
            <div style={{ position: "absolute", top: offset, left: -offset, transform: "translate(-50%, -50%)" }}>
              <GlowingNode label="" icon={<PenIcon size={50} />} color="#8B5CF6" size={120} isActive={true} />
            </div>
          </div>
        )}
      </div>

    </AbsoluteFill>
  );
};
