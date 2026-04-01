"use client";

import { useEffect, useRef, useState } from "react";
import { MOBILE_BREAKPOINT_QUERY } from "@/components/codex/timeline/timelineUtils";

export function useTimelineViewport() {
  const [now, setNow] = useState<Date | null>(null);
  const scrollViewportRef = useRef<HTMLDivElement | null>(null);
  const [scrollViewportWidth, setScrollViewportWidth] = useState(0);
  const scrollAnimationFrameRef = useRef<number | null>(null);
  const scrollTrackingFrameRef = useRef<number | null>(null);
  const lastTrackedScrollLeftRef = useRef(0);
  const stableScrollFramesRef = useRef(0);
  const [isMobileViewport, setIsMobileViewport] = useState(false);

  useEffect(() => {
    const updateNow = () => setNow(new Date());
    const frameId = window.requestAnimationFrame(updateNow);
    const timer = window.setInterval(updateNow, 60000);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_BREAKPOINT_QUERY);
    const updateViewportMode = () => setIsMobileViewport(mediaQuery.matches);

    updateViewportMode();

    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", updateViewportMode);
      return () => mediaQuery.removeEventListener("change", updateViewportMode);
    }

    mediaQuery.addListener(updateViewportMode);
    return () => mediaQuery.removeListener(updateViewportMode);
  }, []);

  useEffect(() => {
    const element = scrollViewportRef.current;
    if (!element) return;

    const updateWidth = () => {
      setScrollViewportWidth(element.clientWidth);
    };

    const updateScrollVariable = () => {
      element.style.setProperty("--timeline-scroll-left", `${element.scrollLeft}px`);
      const timelineRoot = element.closest("[data-timeline-root]");
      if (timelineRoot instanceof HTMLElement) {
        timelineRoot.style.setProperty("--timeline-scroll-left", `${element.scrollLeft}px`);
      }
    };

    const stopMobileScrollTracking = () => {
      if (scrollTrackingFrameRef.current !== null) {
        window.cancelAnimationFrame(scrollTrackingFrameRef.current);
        scrollTrackingFrameRef.current = null;
      }
    };

    const trackMobileScroll = () => {
      const currentScrollLeft = element.scrollLeft;
      updateScrollVariable();

      if (Math.abs(currentScrollLeft - lastTrackedScrollLeftRef.current) < 0.5) {
        stableScrollFramesRef.current += 1;
      } else {
        stableScrollFramesRef.current = 0;
      }

      lastTrackedScrollLeftRef.current = currentScrollLeft;

      if (stableScrollFramesRef.current >= 3) {
        scrollTrackingFrameRef.current = null;
        return;
      }

      scrollTrackingFrameRef.current = window.requestAnimationFrame(trackMobileScroll);
    };

    const requestScrollVariableUpdate = () => {
      if (isMobileViewport) {
        updateScrollVariable();
        lastTrackedScrollLeftRef.current = element.scrollLeft;
        stableScrollFramesRef.current = 0;

        if (scrollTrackingFrameRef.current === null) {
          scrollTrackingFrameRef.current = window.requestAnimationFrame(trackMobileScroll);
        }
        return;
      }

      if (scrollAnimationFrameRef.current !== null) return;
      scrollAnimationFrameRef.current = window.requestAnimationFrame(() => {
        updateScrollVariable();
        scrollAnimationFrameRef.current = null;
      });
    };

    updateWidth();
    updateScrollVariable();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(element);
    element.addEventListener("scroll", requestScrollVariableUpdate, { passive: true });

    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", requestScrollVariableUpdate);
      if (scrollAnimationFrameRef.current !== null) {
        window.cancelAnimationFrame(scrollAnimationFrameRef.current);
        scrollAnimationFrameRef.current = null;
      }
      stopMobileScrollTracking();
    };
  }, [isMobileViewport]);

  return {
    now,
    isMobileViewport,
    scrollViewportRef,
    scrollViewportWidth,
  };
}
