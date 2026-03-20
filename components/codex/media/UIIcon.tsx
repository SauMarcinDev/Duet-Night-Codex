import React from "react";

interface UIIconProps {
  src: string;
  className?: string;
  scale?: number;
}

/**
 * A reusable component for custom UI icons using CSS masks.
 * This allows the icons to inherit the current text color (currentColor)
 * while maintaining their detailed SVG shapes.
 */
export const UIIcon = ({ src, className = "w-6 h-6", scale = 1 }: UIIconProps) => {
  return (
    <div
      className={`${className} bg-current transition-transform duration-300`}
      style={{
        maskImage: `url(${src})`,
        WebkitMaskImage: `url(${src})`,
        maskSize: "contain",
        WebkitMaskSize: "contain",
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
        maskPosition: "center",
        WebkitMaskPosition: "center",
        transform: `scale(${scale})`,
      }}
      aria-hidden="true"
    />
  );
};
