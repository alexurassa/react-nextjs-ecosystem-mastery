"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function AnimateBg() {
  return (
    <>
      <motion.div
        initial={{ y: 10 }}
        animate={{ y: 0 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Button variant="outline"> My Button</Button>
      </motion.div>

      <ul className="text-sm text-muted-foreground grid space-y-2">
        {Array.from({ length: 5 }).map((_, indx) => (
          <motion.li
            key={indx}
            initial={{ transform: "translateX(-100px)" }}
            animate={{ transform: "translateX(0px)" }}
            transition={{ type: "spring", delay: indx * 0.2 }}
          >
            Item {indx}
          </motion.li>
        ))}
      </ul>

      <motion.div
        className="h-24 border rounded-lg bg-secondary aspect-square"
        initial={{visibility: 'hidden'}}
        animate={{ visibility: "visible" }}
        transition={{type: 'spring'}}
        layout
      ></motion.div>
    </>
  );
}
