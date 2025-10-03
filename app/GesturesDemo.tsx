import { motion } from "framer-motion";

export default function GesturesDemo() {
  return (
    <motion.div
      whileHover={{
        scale: 1.2,
        rotate: 5,
        backgroundColor: "var(--color-violet-700)",
        transition: { duration: 0.2 },
      }}
      whileTap={{
        scale: 0.8,
        rotate: -5,
        backgroundColor: "var(--color-violet-700)",
      }}
      transition={{ type: "spring", damping: 17, stiffness: 400 }}
      className="bg-violet-500 size-15 rounded-md"
    ></motion.div>
  );
}
