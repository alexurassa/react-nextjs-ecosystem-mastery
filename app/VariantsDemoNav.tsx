"use client";

import { Button } from "@/components/ui/button";
import { motion, stagger, Variants } from "framer-motion";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Circle, Menu } from "lucide-react";
import { useState } from "react";

export default function VariantsDemoNav() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <div className="flex justify-start p-3">
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button
            aria-label="toggle menu"
            className="rounded-full aspect-square bg-white h-16 hover:bg-white hover:cursor-pointer"
            size="lg"
          >
            <Menu className="text-black size-8" />
          </Button>
        </SheetTrigger>

        <SheetContent
          side="left"
          aria-describedby="items"
          aria-label="animation demo"
        >
          <SheetHeader>
            <SheetTitle>
              Side Navigation Menu
              <span className="sr-only">Animations demo</span>
            </SheetTitle>
          </SheetHeader>

          <ul className="grid space-y-2 p-3 mx-auto w-[85%] overflow-y-auto overflow-x-hidden">
            {Array.from({ length: 10 }).map((_, indx) => (
              <MenuItem key={indx} indx={indx} isOpen={isOpen} />
            ))}
          </ul>
        </SheetContent>
      </Sheet>
    </div>
  );
}

export function MenuItem({ indx, isOpen }: { indx: number; isOpen: boolean }) {
  const itemVariants: Variants = {
    initial: { y: 100, opacity: 0 },
    hover: { scale: 1.1 },
    tapping: { scale: 0.9 },
    opened: (index: number) => ({
      y: 0,
      opacity: 1,
      transition: {
        y: {
          delay: 0.1 * index,
          ease: "easeInOut",
          stiffness: 100,
          velocity: -100,
          when: "beforeChildren",
          delayChildren: stagger(0.1, { ease: "easeOut" }),
        },
      },
    }),
  };

  return (
    <motion.li
      variants={itemVariants}
      initial={"initial"}
      whileHover={"hover"}
      whileTap={"tapping"}
      animate={isOpen ? "opened" : {}}
      custom={indx}
      viewport={{ once: true }}
      className="flex gap-2 items-center hover:cursor-pointer"
    >
      <Circle
        absoluteStrokeWidth={true}
        strokeWidth={1}
        className="stroke-pink-500 size-12"
      />
      <motion.div
        initial={{ y: 50 }}
        whileInView={{ y: 0, transition: { delay: indx * 0.11 } }}
        className="h-6 flex-1 border-2 rounded-md border-violet-500 text-xs font-medium"
      >
        Item {` ${indx + 1}`}
      </motion.div>
    </motion.li>
  );
}
