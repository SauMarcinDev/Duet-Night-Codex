"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type TooltipPlacement = "left" | "right" | "top" | "bottom";

type FloatingTooltipProps = {
  content: ReactNode;
  children: ReactNode;
  disabled?: boolean;
  forceOpen?: boolean;
  tooltipClassName?: string;
  wrapperClassName?: string;
  interactive?: boolean;
  clickToToggle?: boolean;
  preferredPlacement?: "auto" | TooltipPlacement;
  anchorMode?: "trigger" | "cursor";
};

export function FloatingTooltip({
  content,
  children,
  disabled = false,
  forceOpen = false,
  tooltipClassName,
  wrapperClassName,
  interactive = false,
  clickToToggle = true,
  preferredPlacement = "auto",
  anchorMode = "trigger",
}: FloatingTooltipProps) {
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const tooltipRef = useRef<HTMLDivElement | null>(null);
  const openedFromFocusRef = useRef(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isPositioned, setIsPositioned] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0 });
  const [cursorPosition, setCursorPosition] = useState<{ x: number; y: number } | null>(null);
  const isTooltipOpen = !disabled && (forceOpen || isOpen);

  useEffect(() => {
    if (!isTooltipOpen) return;

    const updatePosition = () => {
      if (!triggerRef.current || !tooltipRef.current) return;

      const triggerRect = triggerRef.current.getBoundingClientRect();
      const tooltipRect = tooltipRef.current.getBoundingClientRect();
      const viewportPadding = 8;
      const gap = 10;

      const clamp = (value: number, min: number, max: number) =>
        Math.min(Math.max(value, min), max);

      if (anchorMode === "cursor") {
        const cursorX = cursorPosition?.x ?? triggerRect.left + triggerRect.width / 2;
        const topPlacement = {
          fits: triggerRect.top - gap - tooltipRect.height >= viewportPadding,
          top: triggerRect.top - gap - tooltipRect.height,
        };
        const bottomPlacement = {
          fits:
            triggerRect.bottom + gap + tooltipRect.height <=
            window.innerHeight - viewportPadding,
          top: triggerRect.bottom + gap,
        };
        const verticalPlacement =
          preferredPlacement === "bottom"
            ? bottomPlacement.fits
              ? bottomPlacement
              : topPlacement
            : preferredPlacement === "top"
              ? topPlacement.fits
                ? topPlacement
                : bottomPlacement
              : topPlacement.fits
                ? topPlacement
                : bottomPlacement;

        const maxTop = Math.max(
          viewportPadding,
          window.innerHeight - tooltipRect.height - viewportPadding
        );
        const maxLeft = Math.max(
          viewportPadding,
          window.innerWidth - tooltipRect.width - viewportPadding
        );

        setCoords({
          top: clamp(verticalPlacement.top, viewportPadding, maxTop),
          left: clamp(cursorX - tooltipRect.width / 2, viewportPadding, maxLeft),
        });
        setIsPositioned(true);
        return;
      }

      const positions: Record<
        TooltipPlacement,
        { fits: boolean; top: number; left: number }
      > = {
        right: {
          fits:
            triggerRect.right + gap + tooltipRect.width <=
            window.innerWidth - viewportPadding,
          top: triggerRect.top + (triggerRect.height - tooltipRect.height) / 2,
          left: triggerRect.right + gap,
        },
        left: {
          fits:
            triggerRect.left - gap - tooltipRect.width >= viewportPadding,
          top: triggerRect.top + (triggerRect.height - tooltipRect.height) / 2,
          left: triggerRect.left - gap - tooltipRect.width,
        },
        top: {
          fits: triggerRect.top - gap - tooltipRect.height >= viewportPadding,
          top: triggerRect.top - gap - tooltipRect.height,
          left: triggerRect.left + (triggerRect.width - tooltipRect.width) / 2,
        },
        bottom: {
          fits:
            triggerRect.bottom + gap + tooltipRect.height <=
            window.innerHeight - viewportPadding,
          top: triggerRect.bottom + gap,
          left: triggerRect.left + (triggerRect.width - tooltipRect.width) / 2,
        },
      };

      const fallbackOrder: TooltipPlacement[] = ["left", "right", "bottom", "top"];
      const placementOrder: TooltipPlacement[] =
        preferredPlacement === "auto"
          ? ["right", "left", "bottom", "top"]
          : [
              preferredPlacement,
              ...fallbackOrder.filter((placement) => placement !== preferredPlacement),
            ];

      const selectedPlacement =
        placementOrder.find((placement) => positions[placement].fits) ??
        (preferredPlacement === "auto" ? "right" : preferredPlacement);

      const maxTop = Math.max(
        viewportPadding,
        window.innerHeight - tooltipRect.height - viewportPadding
      );
      const maxLeft = Math.max(
        viewportPadding,
        window.innerWidth - tooltipRect.width - viewportPadding
      );

      setCoords({
        top: clamp(positions[selectedPlacement].top, viewportPadding, maxTop),
        left: clamp(positions[selectedPlacement].left, viewportPadding, maxLeft),
      });
      setIsPositioned(true);
    };

    const frameId = window.requestAnimationFrame(updatePosition);
    const handleViewportChange = () => updatePosition();
    window.addEventListener("resize", handleViewportChange);
    window.addEventListener("scroll", handleViewportChange, true);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleViewportChange);
      window.removeEventListener("scroll", handleViewportChange, true);
    };
  }, [anchorMode, cursorPosition, isTooltipOpen, preferredPlacement]);

  useEffect(() => {
    if (!isTooltipOpen) return;

    const closeOnOutsidePointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (triggerRef.current?.contains(target)) return;
      if (tooltipRef.current?.contains(target)) return;
      setIsOpen(false);
      setIsPositioned(false);
    };

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
    };
  }, [isTooltipOpen]);

  if (disabled) {
    return <>{children}</>;
  }

  return (
    <>
      <div
        ref={triggerRef}
        className={`relative ${wrapperClassName ?? ""}`.trim()}
        onMouseEnter={(event) => {
          setCursorPosition({ x: event.clientX, y: event.clientY });
          setIsOpen(true);
        }}
        onMouseMove={(event) => {
          if (anchorMode === "cursor") {
            setCursorPosition({ x: event.clientX, y: event.clientY });
          }
        }}
        onMouseLeave={() => {
          setIsOpen(false);
          setIsPositioned(false);
        }}
        onFocus={() => {
          openedFromFocusRef.current = true;
          setIsOpen(true);
        }}
        onBlur={(event) => {
          const nextFocused = event.relatedTarget as Node | null;
          if (nextFocused && triggerRef.current?.contains(nextFocused)) return;
          openedFromFocusRef.current = false;
          setIsOpen(false);
          setIsPositioned(false);
        }}
        onClick={() => {
          if (!clickToToggle) {
            return;
          }
          setIsOpen((prev) => {
            if (openedFromFocusRef.current && prev) {
              openedFromFocusRef.current = false;
              return true;
            }
            if (prev) setIsPositioned(false);
            return !prev;
          });
        }}
      >
        {children}
      </div>
      {isTooltipOpen &&
        createPortal(
          <div
            ref={tooltipRef}
            role="tooltip"
            className={`fixed z-[9999] rounded-lg border border-[rgba(255,255,255,0.15)] bg-[rgba(20,18,35,0.97)] p-3 shadow-2xl backdrop-blur-xl transition-opacity duration-150 ${
              interactive ? "pointer-events-auto" : "pointer-events-none"
            } ${isPositioned ? "opacity-100" : "opacity-0"} ${
              tooltipClassName ?? "w-56"
            }`.trim()}
            style={{ top: coords.top, left: coords.left }}
          >
            {content}
          </div>,
          document.body
        )}
    </>
  );
}
