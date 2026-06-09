import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GlowingNode } from "../../components/GlowingNode";
import { TrophyIcon, BrainIcon, BarChartIcon, PenIcon, CheckIcon } from "../../components/Icons";

export const Scene4Conclusion: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const fadeOutOpacity = interpolate(frame, [140, 150], [1, 0], { extrapolateRight: "clamp" });

  const isPart1 = frame < 60;
  
  const text1Opacity = interpolate(frame, [0, 10, 50, 60], [0, 1, 1, 0]);
  const text2Scale = spring({ fps, frame: Math.max(0, frame - 60), config: { damping: 14 } });
  const text2Opacity = interpolate(frame, [60, 70], [0, 1]);

  // Fast spinning ring
  const rotation = interpolate(frame, [0, 150], [0, 360]); // 1 full spin
  
  const nodePop1 = spring({ fps, frame: Math.max(0, frame - 10) });
  const nodePop2 = spring({ fps, frame: Math.max(0, frame - 15) });
  const nodePop3 = spring({ fps, frame: Math.max(0, frame - 20) });
  const nodePop4 = spring({ fps, frame: Math.max(0, frame - 25) });

  return (
    <AbsoluteFill style={{ 
      justifyContent: "center", 
      alignItems: "center", 
      opacity: fadeOutOpacity
    }}>
      
      {/* Cinematic Text */}
      <div style={{ position: "absolute", top: "15%", textAlign: "center", width: "100%", zIndex: 10 }}>
        {isPart1 ? (
          <h2 style={{ fontSize: "60px", color: "#6B7280", margin: 0, opacity: text1Opacity, fontWeight: 700 }}>
            Don't just generate text.
          </h2>
        ) : (
          <div>
            <h2 style={{ fontSize: "80px", color: "#1F2937", margin: 0, opacity: text2Opacity, transform: `scale(${text2Scale})`, fontWeight: 900, letterSpacing: "-2px" }}>
              Execute complex workflows.
            </h2>
            <h3 style={{ fontSize: "40px", color: "#10B981", marginTop: "10px", opacity: interpolate(frame, [80, 90], [0, 1]) }}>
              Build an Agent.
            </h3>
          </div>
        )}
      </div>

      {/* Spinning Ring of Agents */}
      <div style={{ position: "absolute", top: "60%", left: "50%", transform: "translate(-50%, -50%)" }}>
        
        {/* Central Trophy */}
        <div style={{ transform: `scale(${interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" })})` }}>
          <GlowingNode label="" icon={<TrophyIcon size={80} />} color="#10B981" size={200} isActive={true} />
        </div>

        {/* Orbiting nodes */}
        <div style={{ position: "absolute", top: "50%", left: "50%", width: "400px", height: "400px", transform: `translate(-50%, -50%) rotate(${rotation}deg)` }}>
          <div style={{ position: "absolute", top: "-40px", left: "50%", transform: `translateX(-50%) rotate(${-rotation}deg) scale(${nodePop1})` }}>
            <GlowingNode label="" icon={<BrainIcon size={40} />} color="#3B82F6" size={100} isActive={true} />
          </div>
          <div style={{ position: "absolute", bottom: "-40px", left: "50%", transform: `translateX(-50%) rotate(${-rotation}deg) scale(${nodePop2})` }}>
            <GlowingNode label="" icon={<CheckIcon size={40} />} color="#EF4444" size={100} isActive={true} />
          </div>
          <div style={{ position: "absolute", top: "50%", left: "-40px", transform: `translateY(-50%) rotate(${-rotation}deg) scale(${nodePop3})` }}>
            <GlowingNode label="" icon={<BarChartIcon size={40} />} color="#F59E0B" size={100} isActive={true} />
          </div>
          <div style={{ position: "absolute", top: "50%", right: "-40px", transform: `translateY(-50%) rotate(${-rotation}deg) scale(${nodePop4})` }}>
            <GlowingNode label="" icon={<PenIcon size={40} />} color="#8B5CF6" size={100} isActive={true} />
          </div>
        </div>

      </div>

    </AbsoluteFill>
  );
};
