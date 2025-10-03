"use client";
import { motion, animate, useMotionValue, useTransform } from "framer-motion";
import { useEffect } from "react";

export default function AnimateControlsDemo() {
    const count = useMotionValue(0)
    const rounded = useTransform(() => Math.round(count.get()))

    useEffect(() => {
        const controls = animate(count, 1007, {duration: 5})

        return () => controls.stop()
    }, )

    return <motion.pre className="text-3xl oldstyle-nums text-sky-500 font-semibold">{rounded}</motion.pre>
}