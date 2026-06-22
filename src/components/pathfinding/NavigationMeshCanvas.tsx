"use client";

import { useEffect, useRef } from "react";
import type { DisplayMode, IntervalStep, PathfindingScenarioData } from "@/types/pathfinding";
import { drawPathfindingScene } from "@/lib/canvas/pathfinding-scene";

export default function NavigationMeshCanvas({
  data,
  displayMode,
  step,
}: {
  data: PathfindingScenarioData;
  displayMode: DisplayMode;
  step: IntervalStep;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas) {
      return;
    }

    const render = () => {
      const rect = canvas.getBoundingClientRect();
      const context = canvas.getContext("2d");
      const dpr = window.devicePixelRatio || 1;

      if (!context || rect.width === 0 || rect.height === 0) {
        return;
      }

      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      context.setTransform(
        (rect.width * dpr) / data.stageSize.width,
        0,
        0,
        (rect.height * dpr) / data.stageSize.height,
        0,
        0,
      );

      drawPathfindingScene({
        context,
        data,
        displayMode,
        step,
      });
    };

    render();

    const resizeObserver = new ResizeObserver(render);
    resizeObserver.observe(canvas);

    return () => resizeObserver.disconnect();
  }, [data, displayMode, step]);

  return (
    <canvas
      aria-label="Canvas rendering of the navigation mesh pathfinding scene"
      className="h-full w-full"
      ref={canvasRef}
      role="img"
    />
  );
}
