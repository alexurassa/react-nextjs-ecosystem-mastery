import { Input } from "@/components/ui/input";
import React from "react";
import { create } from "zustand";
import { combine } from "zustand/middleware";

const usePersonStore = create(
  combine({ firstName: "", lastName: "" }, (set) => ({
    updateFname: (firstName: string) =>
      set(() => ({ firstName: firstName.toUpperCase() })),
    updateLname: (lastName: string) =>
      set(() => ({ lastName: lastName.toUpperCase() })),
  }))
);

const PersonStateDemo: React.FC = () => {
  const { firstName, lastName, updateFname, updateLname } = usePersonStore();

  return (
    <div className="min-h-screen grid place-content-center">
      <div className="grid gap-3 grid-cols-[repeat(2,_minmax(100px,_1fr))]">
        <div className="grid space-y-2">
          <p className="text-destructive"> {firstName} </p>
          <Input
            value={firstName}
            onChange={({ target }) => updateFname(target.value)}
            placeholder="First name"
          />
        </div>
        <div className="grid space-y-2">
          <p className="text-destructive"> {lastName} </p>
          <Input
            value={lastName}
            onChange={({ target }) => updateLname(target.value)}
            placeholder="Last name"
          />
        </div>
      </div>
    </div>
  );
};

export default PersonStateDemo;
