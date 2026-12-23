import { motion, useReducedMotion } from "motion/react";

const revealVariants = {
  fade: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  rise: {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0 },
  },
  fromLeft: {
    hidden: { opacity: 0, x: -18 },
    visible: { opacity: 1, x: 0 },
  },
  fromRight: {
    hidden: { opacity: 0, x: 18 },
    visible: { opacity: 1, x: 0 },
  },
  scale: {
    hidden: { opacity: 0, scale: 0.975 },
    visible: { opacity: 1, scale: 1 },
  },
};

export default function Reveal({
  as = "div",
  children,
  className = "",
  delay = 0,
  variant = "rise",
}) {
  const shouldReduceMotion = useReducedMotion();
  const Element = motion[as] || motion.div;
  const variants = revealVariants[variant] || revealVariants.rise;
  return (
    <Element
      className={className}
      initial={shouldReduceMotion ? false : "hidden"}
      transition={{
        delay: delay / 1000,
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      variants={variants}
      viewport={{ amount: 0.14, once: true }}
      whileInView="visible"
    >
      {children}
    </Element>
  );
}
