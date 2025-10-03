"use client";
import { motion, Variants } from "framer-motion";

export default function ValueTransitionsDemo() {
  <motion.div
    initial={{ opacity: 0, scale: 0.5 }}
    animate={{
      opacity: 1,
      scale: 1,
      transition: {
        default: { duration: 0.8, type: "spring", ease: [0, 0.7, 0.2, 1.1] },
        opacity: { ease: "linear" },
      },
    }}
    whileHover={{
      scale: 1.1,
      transition: {
        visualDuration: 0.3,
        type: "spring",
        damping: 5,
        stiffness: 500,
      },
    }}
    className="rounded-full size-48 bg-sky-500"
  />;
}
