"use client";
import { motion, useTime, useTransform } from "framer-motion";

export default function UseTimeDemo() {
  const time = useTime();
  const rotate = useTransform(time, [0, 4000], [0, 360], { clamp: false });

  const smallBox = {
    rotate: useTransform(() => rotate.get() * 1.5),
  };

  const tinyBox = {
    rotate: useTransform(() => -rotate.get() * 2),
  };

  return (
    <div className="w-96 aspect-square relative border">
      <div className="absolute   size-96 grid grid-cols-4 gap-12 top-1/2 left-1/2 -translate-1/2">
        {Array.from({ length: 13 }).map((_, indx) => {
          if (indx === 6) {
            return (
              <div
                key={indx}
                className="col-start-2 col-end-4 row-start-2 row-end-4"
              ></div>
            );
          }
          return (
            <motion.div key={indx} className="bg-purple-500" style={tinyBox} />
          );
        })}
      </div>
      <div className="absolute   size-40 grid grid-cols-2 gap-8 top-1/2 left-1/2 -translate-1/2">
        {Array.from({ length: 4 }).map((_, indx) => (
          <motion.div key={indx} className="bg-pink-300" style={smallBox} />
        ))}
      </div>
      <motion.div
        style={{ rotate }}
        className="bg-pink-500 size-20 absolute top-1/2 left-1/2 -translate-1/2"
      />
    </div>
  );
}
