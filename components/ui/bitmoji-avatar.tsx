"use client";

import { motion } from "framer-motion";

// A stylized, animated "bitmoji/memoji-like" avatar built entirely from the
// site's own design tokens (accent cyan, amber, ink) so it reads as part of
// the same system rather than a bolted-on illustration. Floats gently,
// blinks periodically, and reacts on hover — inspired by memoji-style
// portfolio heroes, rebuilt in our own palette.

export function AnimatedAvatar({ className }: { className?: string }) {
  return (
    <motion.div
      className={className}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      whileHover={{ scale: 1.04, rotate: -2 }}
    >
      <svg viewBox="0 0 240 240" className="h-full w-full" role="img" aria-label="Illustrated avatar of Shashwat Shukla">
        <defs>
          <radialGradient id="avatarGlow" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#00D9FF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#00D9FF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* backdrop glow, pulses slowly */}
        <circle cx="120" cy="120" r="112" fill="#0F141C" />
        <motion.circle
          cx="120"
          cy="120"
          r="112"
          fill="url(#avatarGlow)"
          animate={{ opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* shoulders / shirt */}
        <path d="M75 205 C75 175 95 165 120 165 C145 165 165 175 165 205 L165 220 L75 220 Z" fill="#0AA8C4" />
        <path d="M95 190 C105 200 135 200 145 190 L150 220 L90 220 Z" fill="#0B1017" />

        {/* neck */}
        <rect x="105" y="140" width="30" height="35" rx="10" fill="#E8B888" />

        {/* head */}
        <ellipse cx="120" cy="108" rx="56" ry="60" fill="#F0C49A" />
        <circle cx="65" cy="112" r="9" fill="#F0C49A" />
        <circle cx="175" cy="112" r="9" fill="#F0C49A" />

        {/* hair */}
        <path
          d="M63 100 C58 55 88 30 120 30 C154 30 184 56 178 100
             C178 78 165 62 148 58 C150 68 144 74 138 70
             C132 82 108 82 100 68 C92 74 84 70 84 60
             C70 66 64 82 63 100 Z"
          fill="#161B26"
        />
        <path d="M63 100 C60 84 64 70 72 60 C68 74 70 90 66 106 Z" fill="#161B26" />

        {/* eyebrows */}
        <rect x="90" y="97" width="20" height="4.5" rx="2.25" fill="#161B26" />
        <rect x="130" y="97" width="20" height="4.5" rx="2.25" fill="#161B26" />

        {/* glasses */}
        <g stroke="#00D9FF" strokeWidth="3.5" fill="rgba(0,217,255,0.08)">
          <rect x="82" y="106" width="34" height="26" rx="8" />
          <rect x="124" y="106" width="34" height="26" rx="8" />
          <line x1="116" y1="118" x2="124" y2="118" strokeWidth="3" />
          <line x1="82" y1="112" x2="70" y2="108" strokeWidth="3" strokeLinecap="round" />
          <line x1="158" y1="112" x2="170" y2="108" strokeWidth="3" strokeLinecap="round" />
        </g>
        {/* lens glint */}
        <motion.rect
          x="88"
          y="110"
          width="6"
          height="10"
          rx="2"
          fill="#ffffff"
          opacity="0.5"
          animate={{ opacity: [0.15, 0.55, 0.15] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* eyes (open) */}
        <circle cx="99" cy="119" r="3.4" fill="#161B26" />
        <circle cx="141" cy="119" r="3.4" fill="#161B26" />

        {/* blinking eyelids */}
        <motion.rect
          x="90"
          y="115.5"
          width="18"
          height="7"
          fill="#F0C49A"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: [0, 0, 1, 0, 0] }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.92, 0.95, 0.98, 1], ease: "easeInOut" }}
          style={{ transformOrigin: "99px 119px" }}
        />
        <motion.rect
          x="132"
          y="115.5"
          width="18"
          height="7"
          fill="#F0C49A"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: [0, 0, 1, 0, 0] }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.92, 0.95, 0.98, 1], ease: "easeInOut" }}
          style={{ transformOrigin: "141px 119px" }}
        />

        {/* nose */}
        <path d="M120 122 C120 130 116 134 120 137" stroke="#D9A66C" strokeWidth="2.5" fill="none" strokeLinecap="round" />

        {/* smile */}
        <path d="M104 146 C112 154 128 154 136 146" stroke="#161B26" strokeWidth="3.2" fill="none" strokeLinecap="round" />

        {/* blush */}
        <ellipse cx="88" cy="134" rx="7" ry="4" fill="#FFB366" opacity="0.35" />
        <ellipse cx="152" cy="134" rx="7" ry="4" fill="#FFB366" opacity="0.35" />

        {/* floating code-bracket badge, bobs on its own offset rhythm */}
        <motion.g
          animate={{ y: [0, -6, 0], rotate: [0, 6, 0] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          style={{ transformOrigin: "178px 46px" }}
        >
          <g transform="translate(178, 46)">
            <circle r="17" fill="#0F141C" stroke="#00D9FF" strokeWidth="1.5" opacity="0.9" />
            <text x="0" y="6" textAnchor="middle" fontFamily="ui-monospace, monospace" fontSize="15" fill="#00D9FF">
              {"</>"}
            </text>
          </g>
        </motion.g>
      </svg>
    </motion.div>
  );
}
