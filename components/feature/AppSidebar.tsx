import Image from "next/image";
import ShopwaveImage from "@/public/Shopware.png";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  BriefcaseMedicalIcon,
  CableIcon,
  CalendarIcon,
  HomeIcon,
  LogOutIcon,
  MessageCircleIcon,
  MessageCircleQuestionMark,
  SettingsIcon,
  ShirtIcon,
} from "lucide-react";

export default function AppSidebar() {
  return (
    <div className="h-full flex flex-col space-y-4">
      <Image
        src={ShopwaveImage}
        alt="shopwave logo"
        className="w-48 h-auto mb-3 sticky top-0 z-10 bg-inherit"
      />

      <div className="flex-1 overflow-y-auto z-0 pr-2 ">
        <div className="h-full flex flex-col space-y-6 ">
              <Command className="max-h-[600px] min-h-[400px]">
          <CommandInput placeholder="Search" />

          <CommandList className="overflow-y-auto">
            <CommandEmpty>No such command</CommandEmpty>

            <CommandGroup heading="MENU">
              <CommandItem className="capitalize">
                <HomeIcon />
                Dashboard
              </CommandItem>
              <CommandItem className="capitalize">
                <HomeIcon />
                Analytics
              </CommandItem>
              <CommandItem className="capitalize">
                <MessageCircleIcon className="rotate-x-180" />
                Chat
              </CommandItem>
              <CommandItem className="capitalize">
                <CalendarIcon />
                Calendar
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />

            <CommandGroup heading="STORES">
              <CommandItem>
                <ShirtIcon />
                Fashion Hive
              </CommandItem>
              <CommandItem>
                <BriefcaseMedicalIcon />
                Health Mart
              </CommandItem>
              <CommandItem>
                <CableIcon />
                Tech Nest
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>

        {/* others */}
        <div className="mt-auto grid gap-y-5 px-3">
          <span className="uppercase text-muted-foreground text-xs font-semibold">
            others
          </span>

          <ul className="grid gap-y-6 font-medium text-sm text-gray-500">
            <li className="inline-flex gap-3 items-center">
              <MessageCircleQuestionMark />
              Get Help
            </li>
            <li className="inline-flex gap-3 items-center">
              <SettingsIcon />
              Settings
            </li>
            <li className="inline-flex gap-3 items-center">
              <LogOutIcon />
              Log out
            </li>
          </ul>
        </div>
        </div>
      </div>
    </div>
  );
}
