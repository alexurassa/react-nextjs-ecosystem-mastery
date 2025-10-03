"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

const tabs = [
  { icon: "🍅", label: "Tomato" },
  { icon: "🥬", label: "Lettuce" },
  { icon: "🧀", label: "Cheese" },
  { icon: "🥕", label: "Carrot" },
  { icon: "🍌", label: "Banana" },
  { icon: "🫐", label: "Blueberries" },
  { icon: "🥂", label: "Champers?" },
];


export default function SharedLayoutAnimation() {
  const [selectedTab, setSelectedTab] = useState(tabs[0]);

  const {scrollYProgress} = useScroll()

  return (
    <Tabs defaultValue={selectedTab} orientation="vertical" className="border rounded-lg w-[80%] h-auto p-4 my-5 mx-auto bg-slate-50">
      <TabsList className="mx-auto">
        {tabs.map((tabItem) => (
          <motion.div
            key={tabItem.label}
            layoutId="bgColor"
            initial={{ backgroundColor: null }}
          >
            <TabsTrigger value={tabItem} >
              {tabItem.icon} {tabItem.label}
            </TabsTrigger>
          </motion.div>
        ))}
      </TabsList>

      {tabs.map((tabItem) => (
        <TabsContent
          key={tabItem.label}
          value={tabItem}
          className="grid place-content-center"
        >
          <AnimatePresence mode="wait">
            <motion.div
              className="text-9xl"
              initial={{ y: 10 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {tabItem.icon}
            </motion.div>
          </AnimatePresence>
        </TabsContent>
      ))}
    </Tabs>
  );
}


