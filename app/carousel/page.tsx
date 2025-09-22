"use client";

import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useEffect, useRef, useState } from "react";
import Autoplay from "embla-carousel-autoplay";

export default function CarouselDemo() {
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [count, setCount] = useState<number>(0);
  const [current, setCurrent] = useState<number>(0);
  const autoplayPlugin = useRef(Autoplay({ stopOnFocusIn: true, delay: 2000 }));

  useEffect(() => {
    if (!carouselApi) {
      return;
    }

    setCount(carouselApi.scrollSnapList().length);

    carouselApi.on("select", () => {
      setCurrent(carouselApi.selectedScrollSnap() + 1);
    });
  }, [carouselApi]);

  return (
    <div className="grid place-content-center h-screen w-full space-y-4">
      <Carousel
        orientation="horizontal"
        opts={{
          loop: true,
          align: "start",
        }}
        setApi={setCarouselApi}
        className="mx-10 my-5 max-w-sm"
        plugins={[autoplayPlugin.current]}
        onMouseLeave={autoplayPlugin.current.play}
        onMouseEnter={autoplayPlugin.current.stop}
      >
        <CarouselContent>
          {Array.from({ length: 20 }).map((_, indx) => (
            <CarouselItem key={indx} className="md:basis-1/1">
              <Card className="w-full">
                <CardContent className="grid place-content-center bg-gradient-to-tr from-indigo-500 to-pink-500 bg-clip-text">
                  <p className="leading-none text-4xl font-semibold text-transparent">
                    {indx + 1}
                  </p>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious />
        <CarouselNext />
      </Carousel>

      <p className="text-center font-medium bg-gradient-to-tr from-violet-500 to-orange-500 bg-clip-text text-transparent">
        Slide {current} of {count}
      </p>
    </div>
  );
}
