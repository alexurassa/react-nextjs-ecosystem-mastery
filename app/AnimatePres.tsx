"use client";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { AnimatePresence, motion, Variants } from "framer-motion";
import Autoplay from "embla-carousel-autoplay";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useRef, useState } from "react";

export default function AnimatePresenceDemo() {
  const autoplay = useRef(Autoplay({ playOnInit: true, delay: 3000 }));
  const [curSlide, setCurSlide] = useState(0);
  const [api, setApi] = useState<CarouselApi>();

  /**
   * MotionConfig 
   * can be used to set configuration for all of child elements
   */

  const textAnimation: Variants = {
    hidden: { opacity: 0, transform: "translateY(100)", transition: {duration: .8} },
    visible: { opacity: 1, transform: "translateY(0)", },
  };

  useEffect(() => {
    if (!api) return;

    setCurSlide(api.selectedScrollSnap());

    api.on("select", () => {
      setCurSlide(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <div className="flex">
      <Carousel
        orientation="horizontal"
        opts={{ loop: true }}
        plugins={[autoplay.current]}
        setApi={setApi}
        className="w-full max-w-xs"
      >
        <CarouselContent
          className="w-full md:w-[400px] h-[200px] py-2"
          onMouseEnter={() => autoplay.current.stop()}
          onMouseLeave={() => autoplay.current.play()}
        >
          {Array.from({ length: 5 }).map((_, indx) => (
            // <div key={indx}>
            <CarouselItem key={indx} className="pl-2 basis-1/2">
              <Card className="w-full h-full">
                <CardContent className="h-full flex items-center justify-center">
                  {curSlide === indx ? (
                    <AnimatePresence propagate mode="wait">
                      <motion.span
                        key={indx}
                        variants={textAnimation}
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        transition={{ duration: 1.8 }}
                        className="text-4xl font-semibold text-secondary-foreground"
                      >
                        {indx + 1}
                      </motion.span>
                    </AnimatePresence>
                  ) : null}
                </CardContent>
              </Card>
            </CarouselItem>
            // </div>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  );
}
