"use client";

import { useRef, useState, type MouseEvent, type ReactNode } from "react";

interface HoverButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  glowColor?: string;
  backgroundColor?: string;
  textColor?: string;
  hoverTextColor?: string;
}

export function HoverButton({
  children,
  onClick,
  className = "",
  disabled = false,
  glowColor = "#00ffc3",
  backgroundColor = "#111827",
  textColor = "#ffffff",
  hoverTextColor = "#67e8f9",
}: HoverButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (event: MouseEvent<HTMLButtonElement>) => {
    const bounds = buttonRef.current?.getBoundingClientRect();
    if (!bounds) return;
    setPosition({ x: event.clientX - bounds.left, y: event.clientY - bounds.top });
  };

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-300 ${disabled ? "cursor-not-allowed opacity-50" : ""} ${className}`}
      style={{ backgroundColor, color: isHovered ? hoverTextColor : textColor }}
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-300 ease-out ${isHovered ? "scale-100" : "scale-0"}`}
        style={{ left: position.x, top: position.y, background: `radial-gradient(circle, ${glowColor} 10%, transparent 70%)` }}
      />
      <span className="relative z-10">{children}</span>
    </button>
  );
}
