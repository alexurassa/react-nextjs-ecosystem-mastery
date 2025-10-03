"use client";
import { Button } from "@/components/ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

export function AnimateCssVars() {
  const [isVisible, setIsVisible] = useState<boolean>(true);
  return (
    // animate using css variables
    <>
      <AnimatePresence initial={false}>
        {isVisible ? (
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            className="bg-sky-500 size-24 rounded-lg"
            key="modal"
          ></motion.div>
        ) : null}
      </AnimatePresence>

      <motion.div whileTap={{y: 10}}>
        <Button
          onClick={() => setIsVisible((prev) => !prev)}
          variant="secondary"
          className=" w-full"
        >
          {isVisible ? "Hide" : "Show"}
        </Button>
      </motion.div>
    </>
  );
}
