"use client";

import { ReactNode, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";

type VirtualizedCardGridProps<T> = {
  items: T[];
  gridClassName: string;
  getItemKey: (item: T, index: number) => string;
  renderItem: (item: T, index: number) => ReactNode;
  renderMeasurementItem?: (item: T, index: number) => ReactNode;
  overscanRows?: number;
  rowGapPx?: number;
  virtualizationThreshold?: number;
  measurementCacheKey?: string;
  estimatedRowHeight?: number;
  debugLabel?: string;
  debug?: boolean;
};

const DEFAULT_OVERSCAN_ROWS = 5;
const DEFAULT_ROW_GAP_PX = 12;
const DEFAULT_VIRTUALIZATION_THRESHOLD = 120;
const rowHeightCache = new Map<string, number>();
const useHydratingLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

function isWindowTarget(target: HTMLElement | Window): target is Window {
  return target === window;
}

function getScrollableParent(node: HTMLElement | null): HTMLElement | Window {
  if (!node) return window;

  const explicitScrollRoot = node.closest("[data-codex-scroll-root='true']");
  if (explicitScrollRoot instanceof HTMLElement) {
    return explicitScrollRoot;
  }

  let current = node.parentElement;
  while (current) {
    const style = window.getComputedStyle(current);
    const overflowY = style.overflowY;
    const isScrollable = overflowY === "auto" || overflowY === "scroll" || overflowY === "overlay";

    if (isScrollable) {
      return current;
    }

    current = current.parentElement;
  }

  return window;
}

function getScrollTop(target: HTMLElement | Window): number {
  return isWindowTarget(target) ? window.scrollY : target.scrollTop;
}

function getViewportHeight(target: HTMLElement | Window): number {
  return isWindowTarget(target) ? window.innerHeight : target.clientHeight;
}

function getContainerTop(container: HTMLElement, target: HTMLElement | Window): number {
  const containerRect = container.getBoundingClientRect();
  if (isWindowTarget(target)) {
    return containerRect.top + window.scrollY;
  }

  const targetRect = target.getBoundingClientRect();
  return containerRect.top - targetRect.top + target.scrollTop;
}

function getColumnCount(viewportWidth: number): number {
  if (viewportWidth >= 1536) return 8;
  if (viewportWidth >= 1280) return 6;
  if (viewportWidth >= 1024) return 5;
  if (viewportWidth >= 768) return 4;
  if (viewportWidth >= 640) return 3;
  return 2;
}

export function VirtualizedCardGrid<T>({
  items,
  gridClassName,
  getItemKey,
  renderItem,
  renderMeasurementItem,
  overscanRows = DEFAULT_OVERSCAN_ROWS,
  rowGapPx = DEFAULT_ROW_GAP_PX,
  virtualizationThreshold = DEFAULT_VIRTUALIZATION_THRESHOLD,
  measurementCacheKey,
  estimatedRowHeight = 0,
  debugLabel,
  debug = false,
}: VirtualizedCardGridProps<T>) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const measureRowRef = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const scrollIdleTimeoutRef = useRef<number | null>(null);
  const [isClientReady, setIsClientReady] = useState(false);
  const [viewportWidth, setViewportWidth] = useState<number | null>(null);
  const [scrollTop, setScrollTop] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(0);
  const [containerTop, setContainerTop] = useState(0);
  const [measuredRowHeight, setMeasuredRowHeight] = useState(0);
  const [scrollParent, setScrollParent] = useState<HTMLElement | Window | null>(null);

  const columnCount = useMemo(
    () => getColumnCount(viewportWidth ?? 0),
    [viewportWidth]
  );
  const resolvedMeasurementCacheKey = `${measurementCacheKey ?? debugLabel ?? "grid"}:${columnCount}`;
  const shouldVirtualize = isClientReady && scrollParent !== null && viewportWidth !== null && items.length >= virtualizationThreshold;
  const sampleItems = useMemo(() => items.slice(0, Math.min(items.length, columnCount)), [columnCount, items]);
  const totalRows = Math.ceil(items.length / columnCount);
  const cachedRowHeight = rowHeightCache.get(resolvedMeasurementCacheKey) ?? 0;
  const effectiveRowHeight = measuredRowHeight > 0 ? measuredRowHeight : (cachedRowHeight || estimatedRowHeight);
  const rowStride = effectiveRowHeight > 0 ? effectiveRowHeight + rowGapPx : 0;
  const totalHeight = totalRows > 0 && effectiveRowHeight > 0
    ? (totalRows * effectiveRowHeight) + ((totalRows - 1) * rowGapPx)
    : 0;

  useHydratingLayoutEffect(() => {
    setScrollParent(getScrollableParent(containerRef.current));
  }, []);

  useHydratingLayoutEffect(() => {
    if (!scrollParent) return;
    const currentScrollParent = scrollParent;

    function setScrollingState(isScrolling: boolean) {
      if (isWindowTarget(currentScrollParent)) return;
      currentScrollParent.setAttribute("data-codex-scrolling", isScrolling ? "true" : "false");
    }

    function updateViewport() {
      const container = containerRef.current;
      setIsClientReady(true);
      setViewportWidth(window.innerWidth);
      setScrollTop(getScrollTop(currentScrollParent));
      setViewportHeight(getViewportHeight(currentScrollParent));
      setContainerTop(container ? getContainerTop(container, currentScrollParent) : 0);
    }

    function scheduleUpdate() {
      setScrollingState(true);
      if (scrollIdleTimeoutRef.current !== null) {
        window.clearTimeout(scrollIdleTimeoutRef.current);
      }
      scrollIdleTimeoutRef.current = window.setTimeout(() => {
        scrollIdleTimeoutRef.current = null;
        setScrollingState(false);
      }, 120);

      if (frameRef.current !== null) return;
      frameRef.current = window.requestAnimationFrame(() => {
        frameRef.current = null;
        updateViewport();
      });
    }

    updateViewport();
    window.addEventListener("resize", scheduleUpdate);
    if (isWindowTarget(currentScrollParent)) {
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
    } else {
      currentScrollParent.addEventListener("scroll", scheduleUpdate, { passive: true });
    }

    return () => {
      window.removeEventListener("resize", scheduleUpdate);
      if (isWindowTarget(currentScrollParent)) {
        window.removeEventListener("scroll", scheduleUpdate);
      } else {
        currentScrollParent.removeEventListener("scroll", scheduleUpdate);
      }
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      if (scrollIdleTimeoutRef.current !== null) {
        window.clearTimeout(scrollIdleTimeoutRef.current);
        scrollIdleTimeoutRef.current = null;
      }
      setScrollingState(false);
    };
  }, [scrollParent]);

  useHydratingLayoutEffect(() => {
    if (!shouldVirtualize) return;
    const node = measureRowRef.current;
    if (!node) return;

    const nextHeight = Math.ceil(node.getBoundingClientRect().height);
    if (nextHeight > 0) {
      rowHeightCache.set(resolvedMeasurementCacheKey, nextHeight);
      setMeasuredRowHeight((current) => current === nextHeight ? current : nextHeight);
    }
  }, [resolvedMeasurementCacheKey, sampleItems, shouldVirtualize]);

  useEffect(() => {
    if (!shouldVirtualize) return;
    const node = measureRowRef.current;
    if (!node) return;

    const observer = new ResizeObserver((entries) => {
      const nextHeight = Math.ceil(entries[0]?.contentRect.height ?? 0);
      if (nextHeight > 0) {
        rowHeightCache.set(resolvedMeasurementCacheKey, nextHeight);
        setMeasuredRowHeight(nextHeight);
      }
    });

    observer.observe(node);
    return () => observer.disconnect();
  }, [resolvedMeasurementCacheKey, sampleItems, shouldVirtualize]);

  if (!shouldVirtualize) {
    return (
      <div ref={containerRef} className="relative z-0">
        <div className={gridClassName}>
          {items.map((item, index) => (
            <div key={getItemKey(item, index)}>
              {renderItem(item, index)}
            </div>
          ))}
        </div>
        {debug ? (
          <div className="fixed bottom-3 left-3 z-[300] max-w-[340px] rounded-lg border border-white/15 bg-[rgba(10,8,18,0.88)] px-3 py-2 font-mono text-[10px] leading-4 text-white shadow-2xl backdrop-blur-md">
            <div className="mb-1 font-bold text-[11px] text-[var(--accent-gold)]">Virtual Grid Debug</div>
            {Object.entries({
              label: debugLabel ?? "grid",
              items: items.length,
              shouldVirtualize,
              isClientReady,
              scrollParent: scrollParent
                ? (isWindowTarget(scrollParent) ? "window" : `${scrollParent.tagName.toLowerCase()}.${scrollParent.className}`)
                : "null",
              viewportWidth: viewportWidth ?? -1,
	              viewportHeight,
	              scrollTop,
	              columnCount,
	              measuredRowHeight: effectiveRowHeight,
	              cachedRowHeight,
              rowStride,
              totalRows,
              totalHeight,
              containerTop: "n/a",
              firstVisibleRow: "n/a",
              lastVisibleRow: "n/a",
              startRow: "n/a",
              endRow: "n/a",
              visibleRowCount: "n/a",
            }).map(([key, value]) => (
              <div key={key} className="flex gap-2">
                <span className="min-w-[112px] text-white/45">{key}</span>
                <span className="break-all text-white/90">{String(value)}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    );
  }

  const firstVisibleRow = rowStride > 0
    ? Math.floor((scrollTop - containerTop) / rowStride)
    : 0;
  const lastVisibleRow = rowStride > 0
    ? Math.ceil(((scrollTop + viewportHeight) - containerTop) / rowStride)
    : Math.min(totalRows - 1, overscanRows * 2);
  const startRow = Math.max(0, firstVisibleRow - overscanRows);
  const endRow = Math.min(totalRows - 1, lastVisibleRow + overscanRows);
  const visibleRows = [];
  const debugInfo = {
    label: debugLabel ?? "grid",
    items: items.length,
    shouldVirtualize,
    isClientReady,
    scrollParent: scrollParent
      ? (isWindowTarget(scrollParent) ? "window" : `${scrollParent.tagName.toLowerCase()}.${scrollParent.className}`)
      : "null",
    viewportWidth: viewportWidth ?? -1,
	    viewportHeight,
	    scrollTop,
	    columnCount,
	    measuredRowHeight: effectiveRowHeight,
	    cachedRowHeight,
    rowStride,
    totalRows,
    totalHeight,
    containerTop,
    firstVisibleRow,
    lastVisibleRow,
    startRow,
    endRow,
    visibleRowCount: Math.max(0, endRow - startRow + 1),
  };

  for (let rowIndex = startRow; rowIndex <= endRow; rowIndex += 1) {
    const startIndex = rowIndex * columnCount;
    const rowItems = items.slice(startIndex, startIndex + columnCount);

    visibleRows.push(
      <div
        key={`row-${rowIndex}`}
        className="absolute inset-x-0"
        style={{ top: rowStride * rowIndex }}
      >
        <div className={gridClassName}>
          {rowItems.map((item, columnIndex) => {
            const itemIndex = startIndex + columnIndex;
            return (
              <div key={getItemKey(item, itemIndex)}>
                {renderItem(item, itemIndex)}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative z-0">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 opacity-0"
        style={{ visibility: "hidden" }}
      >
        <div ref={measureRowRef} className={gridClassName}>
          {sampleItems.map((item, index) => (
            <div key={`measure-${getItemKey(item, index)}`}>
              {(renderMeasurementItem ?? renderItem)(item, index)}
            </div>
          ))}
        </div>
      </div>
	      {effectiveRowHeight > 0 ? (
	        <div style={{ height: totalHeight }}>
	          {visibleRows}
	        </div>
      ) : (
        <div className={gridClassName}>
          {items.map((item, index) => (
            <div key={getItemKey(item, index)}>
              {renderItem(item, index)}
            </div>
          ))}
        </div>
      )}
      {debug ? (
        <div className="fixed bottom-3 left-3 z-[300] max-w-[340px] rounded-lg border border-white/15 bg-[rgba(10,8,18,0.88)] px-3 py-2 font-mono text-[10px] leading-4 text-white shadow-2xl backdrop-blur-md">
          <div className="mb-1 font-bold text-[11px] text-[var(--accent-gold)]">Virtual Grid Debug</div>
          {Object.entries(debugInfo).map(([key, value]) => (
            <div key={key} className="flex gap-2">
              <span className="min-w-[112px] text-white/45">{key}</span>
              <span className="break-all text-white/90">{String(value)}</span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
