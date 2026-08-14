"use client";

import React from "react";

import { cn } from "@/lib/utils";

interface GlobeIllustrationProps {
  className?: string;
  size?: number;
}

export function GlobeIllustration({
  className,
  size = 512,
}: GlobeIllustrationProps) {
  // Pole coordinates for tilted 3D perspective
  const poleX = 345;
  const poleY = 145;
  const radius = 190;
  const centerX = 256;
  const centerY = 256;

  // Concentric latitude circles around North Pole
  const latRadii = [30, 65, 105, 145, 185, 225, 265, 305, 345];

  // Meridian angles (16 lines converging at pole)
  const meridianAngles = Array.from({ length: 16 }).map((_, i) => (i * 360) / 16);

  return (
    <div
      className={cn(
        "group relative flex items-center justify-center p-4",
        className,
      )}
    >
      {/* Premium Light Blue Ambient Radial Backlight Glow */}
      <div className="from-[#2563EB]/25 via-[#0EA5E9]/15 dark:from-[#2563EB]/20 dark:via-[#0EA5E9]/5 absolute top-1/2 left-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 scale-125 rounded-full bg-radial from-10% via-40% to-transparent blur-3xl opacity-90 sm:h-[480px] sm:w-[480px]" />

      {/* 3D Wireframe Globe Container */}
      <div className="relative z-10 flex size-full max-w-[420px] items-center justify-center sm:max-w-[480px]">
        <svg
          width={size}
          height={size}
          viewBox="0 0 512 512"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="size-full transition-transform duration-700 ease-out group-hover:scale-105"
        >
          <defs>
            {/* Sphere Clip Path */}
            <clipPath id="sphereClip">
              <circle cx={centerX} cy={centerY} r={radius} />
            </clipPath>

            {/* Glowing Royal & Electric Blue Orbit Gradients */}
            <linearGradient id="orbitGlow1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#0EA5E9" stopOpacity="0.9" />
              <stop offset="85%" stopColor="#2563EB" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
            </linearGradient>

            <linearGradient id="orbitGlow2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#2563EB" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.2" />
            </linearGradient>

            {/* Outer Mesh Gradient */}
            <radialGradient id="meshGradientBlue" cx="70%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.75" />
              <stop offset="60%" stopColor="#3B82F6" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#0EA5E9" stopOpacity="0.2" />
            </radialGradient>

            <filter id="orbitGlowFilter" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="3.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Background Sphere Outer Border */}
          <circle
            cx={centerX}
            cy={centerY}
            r={radius}
            stroke="#2563EB"
            strokeWidth="1.8"
            strokeOpacity="0.4"
          />

          {/* 3D Tilted Wireframe Mesh inside Clip */}
          <g clipPath="url(#sphereClip)">
            {/* Latitudinal Ellipses radiating from Pole (345, 145) */}
            {latRadii.map((r, index) => (
              <ellipse
                key={`lat-${index}`}
                cx={poleX}
                cy={poleY}
                rx={r}
                ry={r * 0.72}
                stroke="url(#meshGradientBlue)"
                strokeWidth="1.2"
                strokeOpacity={0.6 - index * 0.04}
                transform="rotate(-25 345 145)"
              />
            ))}

            {/* Longitudinal Lines converging at Pole */}
            {meridianAngles.map((angle, index) => {
              const rad = (angle * Math.PI) / 180;
              const x2 = poleX + Math.cos(rad) * 450;
              const y2 = poleY + Math.sin(rad) * 350;
              return (
                <line
                  key={`meridian-${index}`}
                  x1={poleX}
                  y1={poleY}
                  x2={x2}
                  y2={y2}
                  stroke="url(#meshGradientBlue)"
                  strokeWidth="1.2"
                  strokeOpacity="0.45"
                />
              );
            })}
          </g>

          {/* Sweeping Orbital Arc 1: Top Pole Sweep */}
          <path
            d="M 55 125 C 130 15, 370 45, 475 245"
            stroke="url(#orbitGlow1)"
            strokeWidth="2.8"
            strokeLinecap="round"
            filter="url(#orbitGlowFilter)"
            className="animate-pulse"
          />

          {/* Sweeping Orbital Arc 2: Equatorial Front Sweep */}
          <path
            d="M 45 305 C 130 435, 410 405, 485 185"
            stroke="url(#orbitGlow2)"
            strokeWidth="2.8"
            strokeLinecap="round"
            filter="url(#orbitGlowFilter)"
          />

          {/* Glowing Pulse Nodes on Orbit Arcs */}
          <circle
            cx="345"
            cy="145"
            r="4.5"
            fill="#FFFFFF"
            filter="url(#orbitGlowFilter)"
          />
          <circle
            cx="445"
            cy="210"
            r="3.5"
            fill="#0EA5E9"
            filter="url(#orbitGlowFilter)"
          />
        </svg>
      </div>
    </div>
  );
}

export default GlobeIllustration;
