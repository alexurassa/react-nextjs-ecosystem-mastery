"use client";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { useState } from "react";
import SpringDemo from "./SpringDemo";

export default function Home() {
  return (
    <div className="h-screen w-screen flex items-center justify-center ">
      <SpringDemo />
    </div>
  );
}

export function ExitAnimationDemo() {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  return (
    <div className="grid space-y-2">
      <AnimatePresence>
        {isVisible ? (
          <motion.div
            className="size-12 bg-sky-600 rounded-lg"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            key={"animationBox"}
          ></motion.div>
        ) : null}
      </AnimatePresence>

      <motion.button
        whileTap={{ y: 10, transition: { duration: 0.2, ease: "linear" } }}
        className="bg-sky-600 rounded-lg py-2 px-4 w-[70px] text-white"
        onClick={() => setIsVisible((prev) => !prev)}
      >
        {isVisible ? "Hide" : "Show"}
      </motion.button>
    </div>
  );
}

export function ScrollProgressAnimation() {
  <main className="relative h-screen w-screen">
    <motion.div
      style={{ scaleX: scrollYProgress }}
      className="fixed w-full top-0 left-0 right-0 h-3 mb-5 bg-rose-500 origin-[0]"
    ></motion.div>
    <ScrollAnimationDemo />
  </main>;
}

export function ToggleSwitchDemo() {
  const [isOn, setIsOn] = useState(false);
  const toggleSwitch = () => setIsOn((prev) => !prev);

  return (
    <button
      className={cn(
        "bg-pink-200 h-12 w-20 rounded-full p-2 flex",
        isOn ? "justify-end" : "justify-start",
        "hover:cursor-pointer"
      )}
      onClick={toggleSwitch}
    >
      <motion.div
        className="h-full aspect-square rounded-full bg-pink-500"
        layout
        transition={{ type: "spring", visualDuration: 0.2, bounce: 0.3 }}
      ></motion.div>
    </button>
  );
}

export function ScrollAnimationDemo() {
  const leftToRightAnimation = {
    initial: { opacity: 0, x: -150 },
    inView: { opacity: 1, x: 0, transition: { delay: 0.2, duration: 0.3 } },
  };
  const rightToLeftAnimation = {
    initial: { opacity: 0, x: 150 },
    inView: { opacity: 1, x: 0, transition: { delay: 0.2, duration: 0.3 } },
  };

  return (
    <div>
      {Array.from({ length: 50 }).map((_, indx) => (
        <Card key={indx} className="max-w-sm mx-auto mb-5">
          <CardContent className="grid grid-cols-2 gap-8">
            <motion.div
              whileInView={"inView"}
              initial="initial"
              variants={leftToRightAnimation}
              viewport={{ once: true }}
              className="text-lg font-medium"
            >
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem,
              ipsam? Necessitatibus iure illum alias voluptates neque quos
              corrupti temporibus, excepturi nam, minus veritatis quod voluptas
              delectus numquam reprehenderit, ducimus facere.
            </motion.div>

            <motion.div
              whileInView={"inView"}
              initial="initial"
              variants={rightToLeftAnimation}
              viewport={{ once: true }}
              className="text-lg font-medium"
            >
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem,
              ipsam? Necessitatibus iure illum alias voluptates neque quos
              corrupti temporibus, excepturi nam, minus veritatis quod voluptas
              delectus numquam reprehenderit, ducimus facere.
            </motion.div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

function MyButton() {
  const btnAnimation: Variants = {
    hover: {
      scale: 1.1,
      backgroundColor: "var(--color-rose-600)",
    },
    focus: {
      scale: 0.95,
      backgroundColor: "var(--color-rose-700)",
      borderColor: "var(--color-white)",
    },
    tap: {
      scale: 1.1,
      backgroundColor: "var(--color-rose-600)",
      transition: { duration: 0.5 },
    },
  };
  return (
    <motion.button
      variants={btnAnimation}
      whileTap={"tap"}
      whileHover="hover"
      whileFocus={"focus"}
      className="bg-rose-500 text-2xl font-medium px-5 py-3 text-white rounded-lg border-2 border-rose-500"
    >
      Click me
    </motion.button>
  );
}
