import { useSpring, type MotionValue } from "motion/react";

const BUTTER_SPRING = {
  stiffness: 95,
  damping: 26,
  mass: 0.45,
  restDelta: 0.0005,
} as const;

export function useSmoothProgress(progress: MotionValue<number>) {
  return useSpring(progress, BUTTER_SPRING);
}
