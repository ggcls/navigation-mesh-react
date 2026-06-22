"use client";

import { useCallback, useEffect, useState } from "react";
import type { DisplayMode } from "@/types/pathfinding";

const PLAYBACK_INTERVAL_MS = 1800;

export function usePathfindingPlayback(stepCount: number) {
  const [displayMode, setDisplayMode] = useState<DisplayMode>("polyanya");
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const maxStepIndex = Math.max(0, stepCount - 1);

  useEffect(() => {
    if (!isPlaying) {
      return;
    }

    if (stepIndex >= maxStepIndex) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      const nextStep = Math.min(maxStepIndex, stepIndex + 1);

      setStepIndex(nextStep);

      if (nextStep >= maxStepIndex) {
        setIsPlaying(false);
      }
    }, PLAYBACK_INTERVAL_MS);

    return () => window.clearTimeout(timeoutId);
  }, [isPlaying, maxStepIndex, stepIndex]);

  const previousStep = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((value) => Math.max(0, value - 1));
  }, []);

  const nextStep = useCallback(() => {
    setIsPlaying(false);
    setStepIndex((value) => Math.min(maxStepIndex, value + 1));
  }, [maxStepIndex]);

  const resetPlayback = useCallback(() => {
    setIsPlaying(false);
    setStepIndex(0);
    setDisplayMode("polyanya");
  }, []);

  const togglePlayback = useCallback(() => {
    setDisplayMode("polyanya");
    setIsPlaying((value) => {
      if (value || stepCount <= 1) {
        return false;
      }

      setStepIndex((currentStep) => (currentStep >= maxStepIndex ? 0 : currentStep));
      return true;
    });
  }, [maxStepIndex, stepCount]);

  return {
    displayMode,
    stepIndex,
    isPlaying,
    canGoBackward: stepIndex > 0,
    canGoForward: stepIndex < maxStepIndex,
    progress: stepCount > 1 ? (stepIndex / maxStepIndex) * 100 : 100,
    setDisplayMode,
    previousStep,
    nextStep,
    resetPlayback,
    togglePlayback,
  };
}
