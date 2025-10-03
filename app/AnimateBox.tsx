"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export default function AnimateBox() {
  const [x, setX] = useState(0);
  const [y, setY] = useState(0);
  const [rotate, setRotate] = useState(30);

  return (
    <div className="grid gap-4">
      <AnimatePresence>
        <motion.div
          initial={{ x: 0, y: 0, rotate: 0 }}
          animate={{
            x,
            y,
            rotate,
            originX: 0,
            originY: 0,
          }}
          transition={{ type: "spring", bounce: 0.4 }}
          className="shadow-lg bg-transparent border-pink-500 border-dashed border-3 size-48 rounded-lg grid place-content-center  text-xl font-semibold"
        >
          Animate me 😃
        </motion.div>
      </AnimatePresence>

      <div className="grid gap-3 mt-4">
        <AnimateBoxControllerInputs
          id="x"
          min={-200}
          max={200}
          value={x}
          onValueChange={setX}
        />

        <AnimateBoxControllerInputs
          id="y"
          min={-200}
          max={200}
          value={y}
          onValueChange={setY}
        />

        <AnimateBoxControllerInputs
          id="rotate"
          min={0}
          max={360}
          value={rotate}
          onValueChange={setRotate}
        />
      </div>
    </div>
  );
}

export function AnimateBoxControllerInputs({
  id,
  min,
  max,
  value,
  onValueChange,
}: {
  id: string;
  min: number;
  max: number;
  value: number;
  onValueChange: (val) => void;
}) {
  return (
    <div className="flex gap-2 items-center justify-start">
      <Label
        htmlFor={id}
        className="text-lg font-semibold text-rose-500 capitalize"
      >
        {id}
      </Label>
      <Input
        type="range"
        min={min}
        max={max}
        value={value}
        className={cn("w-52 p-0 h-fit m-0 shadow-none")}
        onChange={({ currentTarget: target }) =>
          onValueChange(parseFloat(target.value))
        }
      />

      <Input
        type="number"
        value={value}
        onChange={({ currentTarget }) => onValueChange(currentTarget.value)}
        className="w-18"
        min={min}
        max={max}
        id={id}
      />
    </div>
  );
}
