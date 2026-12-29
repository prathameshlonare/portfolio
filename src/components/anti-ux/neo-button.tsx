"use client";

import React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";
import { cn } from "@/lib/utils";

interface NeoButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  variant?: "primary" | "secondary" | "purple";
  children: React.ReactNode;
}

const PRESS_SPRING = {
  type: "spring" as const,
  stiffness: 520,
  damping: 32,
  mass: 0.8,
};

export function NeoButton({
  variant = "primary",
  className,
  children,
  ...props
}: NeoButtonProps) {
  const prefersReducedMotion = useReducedMotion();

  const variantStyles = {
    primary: "neo-btn",
    secondary: "neo-btn neo-btn-secondary",
    purple: "neo-btn neo-btn-purple",
  };

  return (
    <motion.button
      data-spring="true"
      whileHover={prefersReducedMotion ? undefined : { x: -2, y: -2 }}
      whileTap={prefersReducedMotion ? undefined : { x: 2, y: 2, scale: 0.97 }}
      transition={PRESS_SPRING}
      className={cn(variantStyles[variant], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
}
