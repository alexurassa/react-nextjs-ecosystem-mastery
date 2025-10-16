import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React from "react";
import { toast } from "sonner";
import { create } from "zustand";
import { combine, persist, createJSONStorage } from "zustand/middleware";

type User = {
  username: string;
  firstName: string;
  lastName: string;
  email: string;
};

type Actions = {
  writeUserInfo: (newInfo: User) => void;
};

const useUserStore = create<{ username: string | null } & Actions>()(
  persist(
    (set, get) => ({
      username: null,
      writeUserInfo: (username: string) => set(() => ({ username })),
    }),
    {
      name: "USER_INFO",
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);

export default function UserStoreDemo(): React.FC {
  const { username, writeUserInfo } = useUserStore();

  const submitUserInfo = (username: string) => {
    const prevName = username;
    writeUserInfo(username);

    toast("Username updated", {
      action: (
        <Button variant={"outline"} onClick={() => writeUserInfo(prevName)}>
          Undo
        </Button>
      ),
    });
  };
  return (
    <div className="min-h-screen flex justify-center mt-10">
      <div className="w-full grid space-y-3 max-w-sm">
        <Label className="flex gap-3 items-center">
          Username:
          <Input
            placeholder="Eg. urassa@me"
            value={username}
            onChange={(ev) => submitUserInfo(ev.target.value)}
          />
        </Label>

        <Button onClick={submitUserInfo}>Store</Button>
      </div>
    </div>
  );
}
