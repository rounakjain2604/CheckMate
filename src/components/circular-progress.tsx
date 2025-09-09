'use client';

import * as React from 'react';

interface CircularProgressProps {
  percentage: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
}

export function CircularProgress({
  percentage,
  size = 100,
  strokeWidth = 8,
  color = 'hsl(var(--primary))',
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  const percentageColor = color;

  return (
    <div className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28">
      <svg width="100%" height="100%" viewBox={`0 0 ${size} ${size}`} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="hsl(var(--muted))"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={percentageColor}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.35s' }}
        />
      </svg>
      <div
        className="absolute flex flex-col items-center justify-center"
        style={{ color: percentageColor }}
      >
        <span className="text-xl sm:text-2xl font-bold font-headline">{percentage.toFixed(2)}%</span>
      </div>
    </div>
  );
}
