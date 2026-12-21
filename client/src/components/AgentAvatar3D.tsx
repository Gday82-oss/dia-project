/* Composant Avatar 3D rotatif pour chaque agent Dia
 * Utilise CSS 3D transforms pour un effet de rotation continue
 * Chaque agent a une vitesse et direction de rotation unique
 */

import { useState } from "react";

// Portraits servis par le dépôt (client/public/images/avatars)
const agentImages: Record<string, string> = {
  "AGT-001": "/images/avatars/01-minos.jpg",
  "AGT-002": "/images/avatars/02-diagnos.jpg",
  "AGT-003": "/images/avatars/03-lux.jpg",
  "AGT-004": "/images/avatars/04-chronos.jpg",
  "AGT-005": "/images/avatars/05-lethe.jpg",
  "AGT-006": "/images/avatars/06-psyche.jpg",
  "AGT-007": "/images/avatars/07-dera.jpg",
  "AGT-008": "/images/avatars/08-metis.jpg",
  "AGT-009": "/images/avatars/09-anima.jpg",
  "AGT-010": "/images/avatars/10-noesis.jpg",
  "AGT-011": "/images/avatars/11-eros.jpg",
  "AGT-012": "/images/avatars/12-chloros.jpg",
};

// Vitesses de rotation uniques par agent (en secondes pour un tour complet)
const agentRotationConfig: Record<
  string,
  { duration: number; direction: "normal" | "reverse"; tilt: number }
> = {
  "AGT-001": { duration: 12, direction: "normal", tilt: 5 }, // MINOS - rotation lente, stable
  "AGT-002": { duration: 8, direction: "reverse", tilt: 8 }, // DIAGNOS - rotation rapide, scanning
  "AGT-003": { duration: 10, direction: "normal", tilt: 3 }, // LUX - rotation douce, lumineuse
  "AGT-004": { duration: 15, direction: "reverse", tilt: 2 }, // CHRONOS - rotation très lente, cyclique
  "AGT-005": { duration: 14, direction: "normal", tilt: 10 }, // LÉTHÉ - rotation fluide, ondulante
  "AGT-006": { duration: 9, direction: "reverse", tilt: 7 }, // PSYCHE - rotation émotive, variable
  "AGT-007": { duration: 11, direction: "normal", tilt: 4 }, // DERA - rotation défensive, stable
  "AGT-008": { duration: 6, direction: "normal", tilt: 15 }, // MÉTIS - rotation rapide, imprévisible
  "AGT-009": { duration: 5, direction: "reverse", tilt: 8 }, // ANIMA - rotation très rapide, énergique
  "AGT-010": { duration: 16, direction: "normal", tilt: 6 }, // NOESIS - rotation très lente, contemplative
  "AGT-011": { duration: 7, direction: "reverse", tilt: 12 }, // EROS - rotation rapide, attractive
  "AGT-012": { duration: 20, direction: "reverse", tilt: 3 }, // CHLOROS - rotation ultra-lente, organique
};

interface AgentAvatar3DProps {
  agentCode: string;
  agentColor: string;
  agentName: string;
  size?: "sm" | "md" | "lg" | "xl";
  showGlow?: boolean;
  pauseOnHover?: boolean;
}

export default function AgentAvatar3D({
  agentCode,
  agentColor,
  agentName,
  size = "md",
  showGlow = true,
  pauseOnHover = true,
}: AgentAvatar3DProps) {
  const [isHovered, setIsHovered] = useState(false);
  const imageUrl = agentImages[agentCode];
  const config = agentRotationConfig[agentCode] || {
    duration: 10,
    direction: "normal",
    tilt: 5,
  };

  const sizeClasses: Record<string, { container: string; image: string }> = {
    sm: { container: "w-16 h-16", image: "w-14 h-14" },
    md: { container: "w-28 h-28", image: "w-24 h-24" },
    lg: { container: "w-40 h-40", image: "w-36 h-36" },
    xl: { container: "w-56 h-56", image: "w-48 h-48" },
  };

  const s = sizeClasses[size];

  if (!imageUrl) return null;

  return (
    <div
      className={`${s.container} relative flex items-center justify-center`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ perspective: "600px" }}
    >
      {/* Glow ring */}
      {showGlow && (
        <div
          className="absolute inset-0 rounded-full opacity-40"
          style={{
            background: `radial-gradient(circle, ${agentColor}40 0%, transparent 70%)`,
            animation: `breathe 4s ease-in-out infinite`,
          }}
        />
      )}

      {/* Orbital ring */}
      <div
        className="absolute inset-[-4px] rounded-full border opacity-30"
        style={{
          borderColor: agentColor,
          animation: `spin ${config.duration * 2}s linear infinite ${config.direction}`,
        }}
      />

      {/* 3D rotating container */}
      <div
        className={`${s.image} rounded-full overflow-hidden relative`}
        style={{
          animation:
            pauseOnHover && isHovered
              ? "none"
              : `rotate3d-y ${config.duration}s ease-in-out infinite ${config.direction}`,
          transform: isHovered ? "rotateY(0deg) scale(1.1)" : undefined,
          transition: isHovered ? "transform 0.4s ease-out" : undefined,
          transformStyle: "preserve-3d",
          boxShadow: `0 0 20px ${agentColor}60, inset 0 0 15px ${agentColor}30`,
          border: `2px solid ${agentColor}80`,
        }}
      >
        <img
          src={imageUrl}
          alt={`Avatar 3D de ${agentName}`}
          className="w-full h-full object-cover"
          loading="lazy"
        />

        {/* Holographic overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${agentColor}15 0%, transparent 50%, ${agentColor}10 100%)`,
            mixBlendMode: "overlay",
          }}
        />
      </div>

      {/* Scan line effect */}
      <div
        className="absolute inset-0 rounded-full overflow-hidden pointer-events-none"
        style={{
          animation: `scan-vertical ${config.duration / 2}s linear infinite`,
        }}
      >
        <div
          className="absolute inset-x-0 h-[2px]"
          style={{
            background: `linear-gradient(90deg, transparent, ${agentColor}60, transparent)`,
            top: "50%",
          }}
        />
      </div>
    </div>
  );
}

export { agentImages };
