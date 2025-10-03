"use client";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { MenuIcon, User2Icon } from "lucide-react";
import { useState } from "react";

export default function ScrollLinkedDemo() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrollDir, setScrollDir] = useState<"down" | "up">("down");
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    restDelta: 0.001,
    damping: 30,
  });

  useMotionValueEvent(scrollY, "change", (current) => {
    const diff = current - scrollY.getPrevious();
    setScrollDir(diff > 0 ? "up" : "down");
  });

  console.log("scaleX", scaleX)

  return (
    <div className="h-full w-full relative  py-4">
        
              <motion.div
                className={cn(
                  "h-3 bg-pink-500 w-full fixed top-0 left-0 right-0 origin-left mb-4"
                )}
                style={{ scaleX }}
              />
      <nav
        className={cn(
          "flex items-center gap-3 justify-between py-3 px-5 bg-slate-50 mb-4 top-0",
          scrollDir === "up" ? "fixed top-[12px] w-full" : ""
        )}
      >
        <MenuIcon />
        <User2Icon />
      </nav>
      <ul className="px-3">
        {Array.from({ length: 20 }).map((_, indx) => {
          return (
            <motion.li
              key={indx}
              className="grid space-y-3 border rounded-md mb-4 p-3"
            >
              <h3 className="text-3xl font-semibold leading-none">
                {" "}
                Title {indx + 1}{" "}
              </h3>
              <p className="text-muted-foreground leading-none">
                Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ea
                voluptatibus est mollitia assumenda expedita inventore repellat
                magni quae ab quod repudiandae beatae reprehenderit et, ipsum
                eaque neque animi pariatur quidem?
              </p>
            </motion.li>
          );
        })}
      </ul>
    </div>
  );
}
