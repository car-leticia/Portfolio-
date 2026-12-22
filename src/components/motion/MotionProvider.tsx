"use client";

import { MotionConfig } from "motion/react";

// reducedMotion="user": se a pessoa ativou "reduzir movimento" no sistema,
// o Motion desliga as animações de posição e escala automaticamente.
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
