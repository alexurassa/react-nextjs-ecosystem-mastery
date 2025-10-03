"use client";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CircleIcon } from "lucide-react";
import { useRef } from "react";
import { motion } from "framer-motion";

export default function ScrollTriggeredDemo() {
  const scrollRef = useRef(null);

  return (
    <>
      <ScrollArea
        ref={scrollRef}
        className="mx-auto w-[400px] h-72 rounded-lg bg-slate-50 p-4 my-10 border relative"
      >
        <ul className="grid space-y-2">
          {Array.from({ length: 15 }).map((_, indx) => {
            return (
              <motion.li
                key={indx}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                viewport={{ once: true, root: scrollRef }}
                className="flex items-center gap-3"
              >
                <CircleIcon
                  absoluteStrokeWidth={true}
                  className="stroke-1 stroke-pink-500 size-15"
                />
                <div className="w-full h-8 border-2 rounded-sm border-violet-500"></div>
              </motion.li>
            );
          })}
        </ul>
      </ScrollArea>
    </>
  );
}
