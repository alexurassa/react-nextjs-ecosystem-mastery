"use client";

import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Progress } from "@/components/ui/progress";
import {
  AppleIcon,
  ArrowBigDown,
  ArrowBigUp,
  BadgeCheckIcon,
  ChevronDownIcon,
} from "lucide-react";
import Link from "next/link";
import React from "react";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SelectPortal } from "@radix-ui/react-select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tooltip, TooltipContent } from "@/components/ui/tooltip";
import { TooltipTrigger } from "@radix-ui/react-tooltip";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { toast } from "sonner";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ContextMenuDemo } from "./context-menu-demo";
import { AccordionDemo } from "./accordion-demo";

export default function Home() {
  return (
    <div className="flex flex-wrap p-10 gap-5 justify-start">
      <CheckboxDemo />
      <BirthDatePicker />
      <HoverCardDemo />
      <DatetimePicker />
      <BreadcrumbDemo />
      <SeparatorDemo />
      <ScrollAreaDemo />
      <RadioGroupDemo />
      <SelectDemo />
      <ProgressDemo />
      <TooltipDemo />
      <ToggleGroupDemo />
      <SonnerDemo />
      <SheetDemo />
      <ResizableDemo />
      <CollapsibleDemo />
      <ContextMenuDemo />
      <AccordionDemo />

      <div className="flex gap-3 flex-wrap">
        <Badge>Badge</Badge>
        <Badge variant={"secondary"}>Secondary</Badge>
        <Badge variant={"destructive"}>Destructive</Badge>
        <Badge variant={"outline"}>Outline</Badge>

        <Badge className="bg-blue-500 text-white dark:bg-blue-600">
          <BadgeCheckIcon />
          Verified
        </Badge>

        <Badge className="rounded-full h-5 aspect-square">8</Badge>
        <Badge className="rounded-full h-6 aspect-square">99</Badge>
        <Badge className="rounded-full" variant="default">
          20+
        </Badge>
        <Badge
          asChild
          className="rounded-full bg-green-500 darK:bg-green-600 text-white hover:bg-green-700"
          variant="default"
        >
          <Link href="#">20+</Link>
        </Badge>
      </div>
    </div>
  );
}

function RepoItem({ children }: { children: React.ReactNode }) {
  return <div className="rounded-lg border p-2 font-mono my-3 text-sm">{children}</div>;
}
export function CollapsibleDemo() {
  const [open, setOpen] = React.useState<boolean>(false);
  return (
    <Collapsible open={open} onOpenChange={setOpen} className="max-w-[350px]">
      <div className="flex items-center justify-between gap-5">
        <p className="leading-none font-semibold text-sm">
          @peduarte starred 3 repositories
        </p>
        <CollapsibleTrigger asChild>
          <Button size="icon" variant="ghost">
            {open ? <ArrowBigUp /> : <ArrowBigDown />}
          </Button>
        </CollapsibleTrigger>
      </div>

      <CollapsibleContent>
        <RepoItem>@radix-ui/primitives</RepoItem>
        <RepoItem>@radix-ui/colors</RepoItem>
        <RepoItem>@stitches/react</RepoItem>
      </CollapsibleContent>
    </Collapsible>
  );
}

export function ResizableDemo() {
  return (
    <ResizablePanelGroup
      direction="horizontal"
      className="border rounded-lg min-w-[450px] max-w-[450px] max-h-[400px] min-h-[500px]"
    >
      <ResizablePanel defaultSize={50} className="flex place-content-center">
        One
      </ResizablePanel>
      <ResizableHandle />

      <ResizablePanel defaultSize={50}>
        <ResizablePanelGroup direction="vertical">
          <ResizablePanel
            defaultSize={25}
            className="flex place-content-center"
          >
            Two
          </ResizablePanel>
          <ResizableHandle />
          <ResizablePanel
            defaultSize={25}
            className="flex place-content-center"
          >
            Three
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}

export function SheetDemo() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant={"outline"}>Toggle sheet</Button>
      </SheetTrigger>

      <SheetContent>
        <SheetHeader>
          <SheetTitle>Update Profile</SheetTitle>
          <SheetDescription>
            Use the form below to update your profile
          </SheetDescription>
        </SheetHeader>

        <div className="grid gap-5 px-4">
          <div className="grid gap-3">
            <Label htmlFor="username">Username</Label>
            <Input id="username" />
          </div>
          <div className="grid gap-3">
            <Label htmlFor="city">Username</Label>
            <Input id="city" />
          </div>
        </div>

        <SheetFooter>
          <div className="flex justify-between">
            <Button type="submit">Save changes</Button>
            <SheetClose asChild>
              <Button type="reset" variant="outline">
                Close
              </Button>
            </SheetClose>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}

export function SonnerDemo() {
  function showToast() {
    toast("Event has been created", {
      description: (
        <p className="leading-none text-muted-foreground font-medium">
          {new Date().toLocaleString()}
        </p>
      ),
      action: {
        onClick: () => {},
        label: "Undo",
      },
      closeButton: true,
      cancelButtonStyle: { backgroundColor: "aliceblue" },
      actionButtonStyle: { backgroundColor: "aquamarine" },
    });
  }
  return (
    <Button variant="outline" onClick={showToast}>
      Show Toast
    </Button>
  );
}

export function ToggleGroupDemo() {
  return (
    <ToggleGroup type="multiple" variant={"outline"} aria-label="number">
      <ToggleGroupItem value="1" aria-label="1">
        1
      </ToggleGroupItem>
      <ToggleGroupItem value="2" aria-label="2">
        2
      </ToggleGroupItem>
      <ToggleGroupItem value="3" aria-label="3">
        3
      </ToggleGroupItem>
    </ToggleGroup>
  );
}

export function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button className="w-[150px]">Trigger Tooltip</Button>
      </TooltipTrigger>

      <TooltipContent align="center" side="top" className="bg-amber-300">
        <div className="relative">
          <span className="absolute top-[120%] left-1/2 -translate-1/2 bg-amber-300 size-3 z-[1000] rotate-45"></span>
          <p className="font-medium text-sm text-muted-foreground">
            Add to Library
          </p>
        </div>
      </TooltipContent>
    </Tooltip>
  );
}

export function ScrollAreaDemo() {
  const [tags, setTags] = React.useState<string[]>([]);

  React.useEffect(() => {
    // set tags from an array of 20 items
    setTags(
      Array.from({ length: 30 }).map(
        (_, indx, arr) => `v1.2.0-beta-${arr.length - indx}`
      )
    );
  }, []);

  return (
    <ScrollArea className="h-70 w-48 rounded-lg border p-3">
      <h3 className="font-medium leading-none mb-4 text-sm">Tags</h3>
      {tags.map((tag) => (
        <React.Fragment key={tag}>
          <div className="text-sm text-muted-foreground leading-none">
            {tag}
          </div>
          <Separator className="my-3" />
        </React.Fragment>
      ))}
    </ScrollArea>
  );
}

export function SelectDemo() {
  const [fruits, setFruits] = React.useState<
    { value: string; label: string }[]
  >([
    { value: "apple", label: "Apple" },
    { value: "banana", label: "Banana" },
    { value: "orange", label: "Orange" },
  ]);

  return (
    <Select>
      <SelectTrigger className="min-w-[250px]">
        <SelectValue placeholder="Select a fruit:" />
      </SelectTrigger>

      <SelectContent>
        <SelectGroup>
          <SelectLabel>Suggested fruits</SelectLabel>
          {fruits.map((fruit) => {
            return (
              <SelectItem key={fruit.value} value={fruit.value}>
                <AppleIcon />
                {fruit.label}
              </SelectItem>
            );
          })}
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export function SeparatorDemo() {
  return (
    <div className="grid">
      <div className="space-y-1 grid">
        <span className="font-medium text-sm">Radix Primitives</span>
        <span className="text-muted-foreground font-medium text-sm">
          An open-source UI component library.
        </span>
      </div>
      <Separator className="my-4" />

      <div className="flex space-x-2">
        <span className="text-sm">Blog</span>
        <Separator orientation="vertical" />
        <span className="text-sm">Docs</span>
        <Separator orientation="vertical" />
        <span className="text-sm font-normal">Source</span>
        <Separator orientation="vertical" />
      </div>
    </div>
  );
}

export function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="1">
      {Array.from({ length: 5 }).map((_, indx) => (
        <div key={indx} className="flex items-center gap-3">
          <RadioGroupItem
            value={indx}
            id={`radio${indx}`}
            className="data-[state=checked]:bg-blue-600 border data-[state=checked]:border-blue-600"
          />
          <Label htmlFor={`radio${indx}`}>Item {indx}</Label>
        </div>
      ))}
    </RadioGroup>
  );
}

export function ProgressDemo() {
  const [progress, setProgress] = React.useState(0);

  React.useEffect(() => {
    const timer = setTimeout(() => setProgress(57), 1500);
    return () => clearTimeout(timer);
  }, []);

  return <Progress value={progress} className="max-w-[350px]" />;
}

export function HoverCardDemo() {
  function demoAvatar() {
    return (
      <Avatar>
        <AvatarImage src="./mountains.avif" />
      </Avatar>
    );
  }
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <Button variant="ghost" className="rounded-full min-w-auto w-1">
          {demoAvatar()}
        </Button>
      </HoverCardTrigger>

      <HoverCardContent>
        <div className="flex items-start gap-3">
          <div> {demoAvatar()} </div>

          <div className="grid space-y-1">
            <p className="leading-none text-sm font-medium">Alex Urassa</p>
            <p className="leading-none text-sm text-muted-foreground">
              Innovative Entrepreneur in Technology and Agriculture
            </p>
            <p className="text-muted-foreground text-xs">
              Joined in March 2021
            </p>
          </div>
        </div>
      </HoverCardContent>
    </HoverCard>
  );
}

export function CheckboxDemo() {
  return (
    <Label
      htmlFor="checkbox-demo"
      className="w-full min-w-[350px] md:w-[500px] flex items-start gap-3 px-3 py-5 border rounded-lg bg-accent/50 hover:bg-accent/20 has-[[aria-checked=true]]:bg-blue-50 has-[[aria-checked=true]]:border-blue-600 hover:has-[[aria-checked=true]]:bg-blue-100"
    >
      <Checkbox
        defaultChecked
        id="checkbox-demo"
        className="size-5 data-[state=checked]:text-white data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
      />

      <div className="grid gap-3 font-normal">
        <p className="leading-none font-medium">Enable Notifications</p>
        <div className="text-muted-foreground line-clamp-1 leading-none">
          You can enable notifications at any time you want.
        </div>
      </div>
    </Label>
  );
}

export function BirthDatePicker() {
  const [date, setDate] = React.useState<Date | null>(null);
  const [open, setOpen] = React.useState<boolean>(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          id="button"
          type="button"
          variant="outline"
          className="min-w-[200px] flex justify-between items-center"
        >
          {date ? date.toLocaleDateString() : "Select date"}
          <ChevronDownIcon />
        </Button>
      </PopoverTrigger>

      <PopoverContent>
        <Calendar
          mode="single"
          selected={date}
          onSelect={(value) => {
            setDate(value);
            setOpen(false);
          }}
          captionLayout="dropdown"
        />
      </PopoverContent>
    </Popover>
  );
}

export function DatetimePicker() {
  return (
    <div className="flex space-x-3 items-center">
      <div className="grid space-y-1">
        <Label htmlFor="date">Date</Label>
        <BirthDatePicker />
      </div>

      <div className="grid space-y-1">
        <Label htmlFor="time">Time</Label>
        <Input type="time" id="time" />
      </div>
    </div>
  );
}

export function BreadcrumbDemo() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {/* home */}
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="#">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />

        {/* ... */}
        <BreadcrumbItem>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <BreadcrumbEllipsis />
              <span className="sr-only">Toggle menu</span>
            </DropdownMenuTrigger>

            <DropdownMenuPortal>
              <DropdownMenuContent side="bottom" align="center">
                <DropdownMenuItem>
                  <Link href="#">Introduction</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="#">Documentation</Link>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Link href="#">GitHub</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenuPortal>
          </DropdownMenu>
        </BreadcrumbItem>
        <BreadcrumbSeparator />

        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="#">Components </Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />

        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="#">Breadcrumb </Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
