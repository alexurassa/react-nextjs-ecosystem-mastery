"use client";
import { motion, frame, useSpring, Transition } from "framer-motion";
import React from "react";

export function useFollowPointer(ref: React.RefObject<HTMLDivElement | null>) {
  /**
   * damping -> how quickly the spring settles, lower values create bouncier animation
   * stiffness -> The strength of the spring
   * restDelta -> When to consider the animation complete -- smaller values make animation to take longer to complete.
   */
  const springTransition: Transition = {
    damping: 3,
    stiffness: 50,
    restDelta: 0.001,
  };

  const x = useSpring(0, springTransition);
  const y = useSpring(0, springTransition);

  React.useEffect(() => {
    if (!ref.current) return;

    const handlePointerMove = ({ clientX, clientY }: PointerEvent) => {
      const element = ref.current;

      frame.read(() => {
        x.set(clientX - element?.offsetLeft - element?.offsetWidth / 2);
        y.set(clientY - element?.offsetTop - element?.offsetHeight / 2);
      });
    };

    window.addEventListener("pointermove", handlePointerMove);

    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  return { x, y };
}

export default function SpringDemo() {
  const divRef = React.useRef<HTMLDivElement>(null);
  const { x, y } = useFollowPointer(divRef);

  return (
    <motion.div
      ref={divRef}
      style={{ x, y }}
      className="bg-pink-600 size-16 rounded-full"
    />
  );
}
