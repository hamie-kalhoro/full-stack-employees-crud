import React from "react";
import "./GlowingCard.css";

/**
 * GlowingCard (generic wrapper)
 * Props:
 * - children: React nodes to render inside the glowing frame
 * - glowColor: optional CSS color for the glow (defaults to gold #FFD700)
 * - className: optional additional class names for the inner content
 */
const GlowingCard = ({
  children,
  glowColor = "#FFD700",
  className = "",
  solidThickness = "2px",
  glowSpread = "16px",
  rimThickness,
}) => {
  const rim = rimThickness || solidThickness;
  return (
    <div
      className={`glow-card ${className}`}
      style={{
        // expose CSS variables so the glow color and thin border are customizable via props
        "--glow-color": glowColor,
        "--thin-border": solidThickness,
        "--solid-thickness": solidThickness,
        "--glow-spread": glowSpread,
        "--rim-thickness": rim,
      }}
    >
      {/* glow halo (behind) and solid rims (front) */}
      <div className="glow-halo" aria-hidden="true" />
      <div className="glow-rims" aria-hidden="true">
        <span className="rim top" />
        <span className="rim right" />
        <span className="rim bottom" />
        <span className="rim left" />
      </div>
      {children}
    </div>
  );
};

export default GlowingCard;
