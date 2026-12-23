import React from "react";
import { motion } from "framer-motion";

const EASE_OUT = [0.22, 1, 0.36, 1];

export function HeroReveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}) {
  const initialOffset =
    direction === "up"
      ? { y: 22, x: 0 }
      : direction === "left"
        ? { x: -24, y: 0 }
        : direction === "right"
          ? { x: 24, y: 0 }
          : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: 0.6, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function Reveal({
  children,
  delay = 0,
  direction = "up",
  className = "",
}) {
  const initialOffset =
    direction === "up"
      ? { y: 24, x: 0 }
      : direction === "left"
        ? { x: -24, y: 0 }
        : direction === "right"
          ? { x: 24, y: 0 }
          : { x: 0, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGrid({ children, className = "", stagger = 0.08 }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  hoverLift = true,
  as = "div",
}) {
  const Component = motion[as] || motion.div;
  return (
    <Component
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE_OUT },
        },
      }}
      whileHover={
        hoverLift
          ? { y: -4, transition: { duration: 0.22, ease: EASE_OUT } }
          : undefined
      }
      className={className}
    >
      {children}
    </Component>
  );
}
