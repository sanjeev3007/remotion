import React from 'react';

export const NotebookCard: React.FC<{
  title: string;
  subtitle: string;
  color: string;
  highlightColor: string;
  children: React.ReactNode;
  width?: string;
  height?: string;
}> = ({ title, subtitle, color, highlightColor, children, width = "100%", height = "100%" }) => {
  return (
    <div style={{
      width,
      height,
      backgroundColor: color,
      border: "3px solid #1F2937",
      borderRadius: "12px",
      padding: "30px",
      boxShadow: "8px 8px 0px rgba(0,0,0,0.15)",
      display: "flex",
      flexDirection: "column",
      fontFamily: "'Kalam', 'Comic Sans MS', cursive, sans-serif"
    }}>
      <div style={{ marginBottom: "20px" }}>
        <h2 style={{ fontSize: "40px", color: "#1F2937", margin: 0, fontWeight: "bold", display: "inline-block", position: "relative" }}>
          {/* Highlighter effect */}
          <span style={{ 
            position: "absolute", 
            bottom: "5px", 
            left: "-5px", 
            right: "-5px", 
            height: "20px", 
            backgroundColor: highlightColor, 
            zIndex: 0,
            transform: "rotate(-1deg)"
          }}></span>
          <span style={{ position: "relative", zIndex: 1 }}>{title}</span>
        </h2>
        <h3 style={{ fontSize: "28px", color: "#4B5563", marginTop: "15px", fontWeight: "normal" }}>{subtitle}</h3>
      </div>
      <div style={{ flex: 1, position: "relative" }}>
        {children}
      </div>
    </div>
  );
};
