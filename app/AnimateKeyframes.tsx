"use client";
import { motion } from "framer-motion";

export default function AnimateKeyframesDemo() {
  return (
    <>
      {/* <div className="size-32 relative">
        <div className="absolute bg-linear-to-r from-pink-500 via-violet-500 to-sky-500 w-1/2 h-1/2 top-1/2 -translate-y-1/2 left-1/2 -translate-x-1/2 filter blur-3xl pointer-events-none inset-0"></div>
        <motion.div
          animate={{
            scale: [1, 1, 2, 2, 1],
            rotateZ: [0, 0, 180, 180, 0],
            borderRadius: ["0%", "50%", "50%", "0%"],
          }}
          transition={{
            ease: "easeInOut",
            duration: 2,
            times: [0, 0.2, 0.5, 0.8, 1],
            repeat: Infinity,
            repeatDelay: 1,
          }}
          className="relative h-full w-full bg-rose-500"
        ></motion.div>
      </div> */}

      <motion.div
        whileHover={{
          scale: [null, 1.1, 1.6],
          transition: {
            times: [0, 0.6, 1],
            duration: 0.5,
            ease: ["easeInOut", "easeOut"],
          },
        }}
        transition={{
          duration: 0.3,
          ease: "easeOut",
        }}
        className="bg-sky-500 size-24 rounded-md"
      ></motion.div>
    </>
  );
}
