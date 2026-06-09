import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { GlowingNode } from "../../components/GlowingNode";
import { AnimatedPath } from "../../components/AnimatedPath";
import { NotebookCard } from "../../components/NotebookCard";
import { SearchIcon, PenIcon, ClockIcon, UserIcon, DropletIcon, BrainIcon, BarChartIcon, CheckIcon, FileIcon, TrophyIcon } from "../../components/Icons";

export const Scene2SplitScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Shared timing
  const slideUp = spring({ fps, frame: Math.max(0, frame - 10), config: { damping: 14 } });
  
  // --- Left Side: Single Employee (Slow, sequential) ---
  const isSearch = frame > 60 && frame <= 240;
  const isWrite = frame > 240 && frame <= 420;
  const isWait = frame > 420;

  const workerX = spring({
    fps,
    frame: Math.max(0, frame - (isWrite ? 240 : isWait ? 420 : 60)),
    config: { damping: 12, stiffness: 120 },
  });

  const currentX = interpolate(workerX, [0, 1], [
    isWrite ? -273 : isWait ? 0 : 0, 
    isSearch ? -273 : isWrite ? 0 : isWait ? 273 : 0
  ]);
  const sweatOpacity = Math.sin(frame / 5) * 0.5 + 0.5;

  // --- Right Side: Team (Fast, parallel) ---
  const popIn1 = spring({ fps, frame: Math.max(0, frame - 60), config: { damping: 10, stiffness: 150 } });
  const popIn2 = spring({ fps, frame: Math.max(0, frame - 65), config: { damping: 10, stiffness: 150 } });
  const popIn3 = spring({ fps, frame: Math.max(0, frame - 70), config: { damping: 10, stiffness: 150 } });
  const popIn4 = spring({ fps, frame: Math.max(0, frame - 75), config: { damping: 10, stiffness: 150 } });
  
  const mergeScale1 = spring({ fps, frame: Math.max(0, frame - 360), config: { damping: 12, stiffness: 100 } });
  const mergeScale2 = spring({ fps, frame: Math.max(0, frame - 440), config: { damping: 12, stiffness: 100 } });
  const mergeScale3 = spring({ fps, frame: Math.max(0, frame - 520), config: { damping: 12, stiffness: 100 } });

  return (
    <AbsoluteFill style={{ justifyContent: "center", alignItems: "center" }}>
      <div style={{ display: "flex", width: "100%", height: "100%", padding: "40px", gap: "40px", transform: `translateY(${interpolate(slideUp, [0, 1], [100, 0])})` }}>
        
        {/* LEFT SIDE: LLM */}
        <div style={{ flex: 1 }}>
          <NotebookCard title="LLM • the engine" subtitle="powerful — but you steer everything" color="#FDE68A" highlightColor="#FCD34D" width="100%" height="100%">
            <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center" }}>
              
              <div style={{ display: "flex", width: "100%", justifyContent: "space-between", marginBottom: "40px" }}>
                <div style={{ textAlign: "center", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
                  <SearchIcon size={48} color="#1F2937" /><div style={{ color: "#1F2937", fontWeight: "bold", fontSize: "24px" }}>type the prompt</div>
                </div>
                <div style={{ textAlign: "center", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
                  <PenIcon size={48} color="#1F2937" /><div style={{ color: "#1F2937", fontWeight: "bold", fontSize: "24px" }}>check output</div>
                </div>
                <div style={{ textAlign: "center", flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
                  <ClockIcon size={48} color="#1F2937" /><div style={{ color: "#1F2937", fontWeight: "bold", fontSize: "24px" }}>merge results</div>
                </div>
              </div>

              {/* Frantic Worker */}
              <div style={{ transform: `translateX(${currentX}px)`, display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ position: "relative", backgroundColor: "white", border: "2px solid #1F2937", padding: "20px", borderRadius: "50%", boxShadow: "4px 4px 0px rgba(0,0,0,0.1)" }}>
                  <UserIcon size={64} color="#1F2937" />
                  {frame > 60 && <div style={{ position: "absolute", top: -10, right: -20, opacity: sweatOpacity }}><DropletIcon size={32} color="#3B82F6" /></div>}
                </div>
                {frame > 60 && (
                  <div style={{ backgroundColor: "#1F2937", color: "white", padding: "5px 15px", borderRadius: "10px", fontWeight: "bold", marginTop: "10px" }}>
                    you • driver
                  </div>
                )}
              </div>

            </div>
          </NotebookCard>
        </div>

        {/* RIGHT SIDE: AGENT TEAM */}
        <div style={{ flex: 1 }}>
          <NotebookCard title="Agent • the self-driving car" subtitle="LLM + tools + orchestration + loop" color="#A7F3D0" highlightColor="#6EE7B7" width="100%" height="100%">
            <div style={{ position: "relative", width: "100%", height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}>
              
              {/* Data Flow Orbit - Endless loop! */}
              {frame > 80 && (
                <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
                  <AnimatedPath d="M 140 60 Q 410 0 680 60" delay={80} color="#1F2937" width={820} height={800} duration={30} style={{ opacity: 0.5 }} />
                  <AnimatedPath d="M 680 60 Q 740 390 680 720" delay={100} color="#1F2937" width={820} height={800} duration={30} style={{ opacity: 0.5 }} />
                  <AnimatedPath d="M 680 720 Q 410 780 140 720" delay={120} color="#1F2937" width={820} height={800} duration={30} style={{ opacity: 0.5 }} />
                  <AnimatedPath d="M 140 720 Q 80 390 140 60" delay={140} color="#1F2937" width={820} height={800} duration={30} style={{ opacity: 0.5 }} />
                </div>
              )}

              {/* Snap lines - Output 1 (left: 30%, x:246) */}
              {frame >= 340 && (
                <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
                  <AnimatedPath d="M 140 60 L 246 400" delay={340} color="#1F2937" width={820} height={800} duration={10} style={{ opacity: 0.5 }} />
                  <AnimatedPath d="M 680 60 L 246 400" delay={340} color="#1F2937" width={820} height={800} duration={10} style={{ opacity: 0.5 }} />
                  <AnimatedPath d="M 140 720 L 246 400" delay={340} color="#1F2937" width={820} height={800} duration={10} style={{ opacity: 0.5 }} />
                  <AnimatedPath d="M 680 720 L 246 400" delay={340} color="#1F2937" width={820} height={800} duration={10} style={{ opacity: 0.5 }} />
                </div>
              )}

              {/* Snap lines - Output 2 (left: 50%, x:410) */}
              {frame >= 420 && (
                <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
                  <AnimatedPath d="M 140 60 L 410 400" delay={420} color="#1F2937" width={820} height={800} duration={10} style={{ opacity: 0.5 }} />
                  <AnimatedPath d="M 680 60 L 410 400" delay={420} color="#1F2937" width={820} height={800} duration={10} style={{ opacity: 0.5 }} />
                  <AnimatedPath d="M 140 720 L 410 400" delay={420} color="#1F2937" width={820} height={800} duration={10} style={{ opacity: 0.5 }} />
                  <AnimatedPath d="M 680 720 L 410 400" delay={420} color="#1F2937" width={820} height={800} duration={10} style={{ opacity: 0.5 }} />
                </div>
              )}

              {/* Snap lines - Output 3 (left: 70%, x:574) */}
              {frame >= 500 && (
                <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}>
                  <AnimatedPath d="M 140 60 L 574 400" delay={500} color="#1F2937" width={820} height={800} duration={10} style={{ opacity: 0.5 }} />
                  <AnimatedPath d="M 680 60 L 574 400" delay={500} color="#1F2937" width={820} height={800} duration={10} style={{ opacity: 0.5 }} />
                  <AnimatedPath d="M 140 720 L 574 400" delay={500} color="#1F2937" width={820} height={800} duration={10} style={{ opacity: 0.5 }} />
                  <AnimatedPath d="M 680 720 L 574 400" delay={500} color="#1F2937" width={820} height={800} duration={10} style={{ opacity: 0.5 }} />
                </div>
              )}

              {/* Circular Team Nodes */}
              <div style={{ position: "absolute", top: "20px", left: "100px", transform: `scale(${popIn1})` }}>
                <GlowingNode label="Researcher" icon={<BrainIcon size={40} color="#1F2937" />} color="#E5E7EB" size={80} isActive={true} />
              </div>
              <div style={{ position: "absolute", top: "20px", right: "100px", transform: `scale(${popIn2})` }}>
                <GlowingNode label="Analyst" icon={<BarChartIcon size={40} color="#1F2937" />} color="#E5E7EB" size={80} isActive={true} />
              </div>
              <div style={{ position: "absolute", bottom: "40px", left: "100px", transform: `scale(${popIn3})` }}>
                <GlowingNode label="Writer" icon={<PenIcon size={40} color="#1F2937" />} color="#E5E7EB" size={80} isActive={true} />
              </div>
              <div style={{ position: "absolute", bottom: "40px", right: "100px", transform: `scale(${popIn4})` }}>
                <GlowingNode label="Reviewer" icon={<CheckIcon size={40} color="#1F2937" />} color="#E5E7EB" size={80} isActive={true} />
              </div>

              {/* The 3 Outputs */}
              <div style={{ position: "absolute", top: "50%", left: "30%", transform: `translate(-50%, -50%) scale(${mergeScale1})` }}>
                <GlowingNode label="gives destination" icon={<FileIcon size={48} color="#1F2937" />} color="white" size={90} isActive={true} />
              </div>
              <div style={{ position: "absolute", top: "50%", left: "50%", transform: `translate(-50%, -50%) scale(${mergeScale2})` }}>
                <GlowingNode label="plans route" icon={<FileIcon size={48} color="#1F2937" />} color="white" size={90} isActive={true} />
              </div>
              <div style={{ position: "absolute", top: "50%", left: "70%", transform: `translate(-50%, -50%) scale(${mergeScale3})` }}>
                <GlowingNode label="arrives" icon={<TrophyIcon size={48} color="#1F2937" />} color="white" size={90} isActive={true} />
              </div>

            </div>
          </NotebookCard>
        </div>
      </div>
    </AbsoluteFill>
  );
};
