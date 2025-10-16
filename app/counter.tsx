import { Button } from "@/components/ui/button";
import { MinusIcon, PlusIcon } from "lucide-react";
import React from "react";
import { create } from "zustand";
import { combine } from "zustand/middleware";
import { useShallow } from 'zustand/react/shallow'

const useCounter = create(
  combine({ count: 0 }, (set, get, store) => ({
    increment: () => set(({ count }) => ({ count: count + 1 })),
    decrement: () => set(({ count }) => ({ count: count - 1 })),
    reset: () => set(store.getInitialState()),
  }))
);

const Counter: React.FC = () => {
  const { count, increment, decrement,reset  } = useCounter(useShallow(state => state));

  console.log("re-rendered");

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="min-w-sm flex justify-center gap-3">
        <Button size="icon" variant="outline" onClick={decrement}>
          <MinusIcon />
        </Button>

        <span className="text-2xl font-semibold"> {count} </span>

        <Button size="icon" variant="outline" onClick={increment}>
          <PlusIcon />
        </Button>

        <Button onClick={reset}>Reset</Button>
      </div>
    </div>
  );
};

export default Counter;
