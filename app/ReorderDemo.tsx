"use client";
import React from "react";
import {
  animate,
  motion,
  MotionValue,
  Reorder,
  useDragControls,
  useMotionValue,
} from "framer-motion";
import { Menu } from "lucide-react";

const MenuIcon = motion.create(Menu);

export function Item({ item }: { item: string }) {
  const y = useMotionValue(0);
  const boxShadow = useRaisedShadow(y);
  const dragControls = useDragControls();

  return (
    <Reorder.Item
      value={item}
      dragListener={false}
      dragControls={dragControls}
      style={{ boxShadow, y }}
      className="flex justify-between items-center border rounded-lg p-3 gap-8"
    >
      <div className=" max-w-sm w-full  text-3xl text-gray-500 ">{item}</div>

      <MenuIcon
        whileTap={{ cursor: "grabbing" }}
        whileHover={{ cursor: "grabbing" }}
        onPointerDown={(e) => dragControls.start(e)}
        aria-roledescription="drag to reorder"
        aria-label="grab to reorder"
      />
    </Reorder.Item>
  );
}

export default function ReorderDemo() {
  const [items, setItems] = React.useState([
    "🍅 Tomato",
    "🍌 Banana",
    "🍊 Orange",
    "🥭 Mango",
  ]);

  return (
    <Reorder.Group
      axis="y"
      values={items}
      onReorder={setItems}
      className="grid space-y-1.5"
    >
      {items.map((item) => (
        <Item key={item} item={item}></Item>
      ))}
    </Reorder.Group>
  );
}

export function useRaisedShadow(value: MotionValue<number>) {
  const inactiveShadow = "0px 0px 0px rgba(0,0,0,0.8)";
  const boxShadow = useMotionValue(inactiveShadow);

  React.useEffect(() => {
    let isActive = false;
    value.on("change", (latest) => {
      const wasActive = isActive;
      if (latest !== 0) {
        isActive = true;

        if (isActive !== wasActive) {
          animate(boxShadow, "5px 5px 10px rgba(0,0,0,0.3)");
        }
      } else {
        isActive = false;
        if (isActive !== wasActive) {
          animate(boxShadow, inactiveShadow);
        }
      }
    });
  }, [value, boxShadow]);
}
