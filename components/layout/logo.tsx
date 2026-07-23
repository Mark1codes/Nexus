import React from "react";

interface LogoProps {
  className?: string;
  iconClassName?: string;
  textClassName?: string;
  showText?: boolean;
}

export default function Logo({
  className = "flex items-center gap-2",
  iconClassName = "w-7 h-7 sm:w-8 sm:h-8 text-foreground",
  textClassName = "font-semibold text-sm sm:text-base tracking-tight",
  showText = true,
}: LogoProps) {
  return (
    <div className={className}>
      <svg
        viewBox="0 0 40 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={iconClassName}
      >
        <path
          d="m7.839 40.783 16.03-28.054L20 6 0 40.783h7.839Zm8.214 0H40L27.99 19.894l-4.02 7.032 3.976 6.914H20.02l-3.967 6.943Z"
          fill="currentColor"
          fillRule="evenodd"
          clipRule="evenodd"
        />
      </svg>
      {showText && <span className={textClassName}>NEXUS</span>}
    </div>
  );
}
