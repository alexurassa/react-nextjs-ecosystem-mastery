import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  CalendarDaysIcon,
  ChevronDownIcon,
  DotIcon,
  LockIcon,
} from "lucide-react";
import Link from "next/link";
import {} from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Separator } from "../ui/separator";
import { cn } from "@/lib/utils";

export default function AppHeader({ className }: { className?: string }) {
  const currentDate = new Date().toDateString();

  return (
    <header className={cn("bg-white dark:bg-slate-600 h-full w-full px-4", className)}>
      <div className="h-full flex items-center flex-nowrap justify-between">
        <Breadcrumb className="font-medium">
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Home</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/">Store</Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink asChild>
                <Link href="/" className="flex gap-1 items-center">
                  <span>Health Mart</span>
                  <DotIcon />
                  <LockIcon size={15} />
                  <span>Private</span>
                </Link>
              </BreadcrumbLink>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <div className="flex-1 flex items-center justify-end gap-8">
          <div className="flex items-center gap-1 px-3">
            <div className="rounded-full  aspect-square outline-ring outline-1 p-2">
              <CalendarDaysIcon className="text-gray-500" />
            </div>
            <p className="leading-none">{currentDate}</p>
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <div
                className="flex items-center gap-1 hover:cursor-pointer"
                role="button"
                aria-label="open account actions menu"
              >
                <Avatar>
                  <AvatarImage src=""></AvatarImage>
                  <AvatarFallback>CY</AvatarFallback>
                </Avatar>
                <div className="grid space-y-1">
                  <p className="font-medium text-sm">Cecilia Y.</p>
                  <p className="text-muted-foreground text-sm font-normal">
                    Branch Manager
                  </p>
                </div>

                <ChevronDownIcon />
              </div>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Account settings</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
      <Separator />
    </header>
  );
}
