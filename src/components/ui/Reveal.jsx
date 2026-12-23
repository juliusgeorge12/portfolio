import { motion, useReducedMotion } from "motion/react";

const revealVariants = {
  reduced: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  rise: {
    hidden: { opacity: 0, y: 34 },
    visible: { opacity: 1, y: 0 },
  },
  fromLeft: {
    hidden: { opacity: 0, x: -30 },
    visible: { opacity: 1, x: 0 },
  },
  fromRight: {
    hidden: { opacity: 0, x: 30 },
    visible: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.94 },
    visible: { opacity: 1, scale: 1 },
  },
};

export default function Reveal({
  as = "div",
  children,
  className = "",
  delay = 0,
  duration = 0.9,
  variant = "rise",
}) {
  const shouldReduceMotion = useReducedMotion();
  const Element = motion[as] || motion.div;
  const variants = shouldReduceMotion
    ? revealVariants.reduced
    : revealVariants[variant] || revealVariants.rise;
  const animationDuration = shouldReduceMotion
    ? Math.min(duration, 0.45)
    : duration;

  return (
    <Element
      className={className}
      initial="hidden"
      transition={{
        delay: delay / 1000,
        duration: animationDuration,
        ease: [0.16, 1, 0.3, 1],
      }}
      variants={variants}
      viewport={{ amount: 0.14, once: true }}
      whileInView="visible"
    >
      {children}
    </Element>
  );
}
