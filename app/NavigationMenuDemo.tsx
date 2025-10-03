"use client";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import Link from "next/link";

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Alert Dialog",
    href: "/docs/primitives/alert-dialog",
    description:
      "A modal dialog that interrupts the user with important content and expects a response.",
  },
  {
    title: "Hover Card",
    href: "/docs/primitives/hover-card",
    description:
      "For sighted users to preview content available behind a link.",
  },
  {
    title: "Progress",
    href: "/docs/primitives/progress",
    description:
      "Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.",
  },
  {
    title: "Scroll-area",
    href: "/docs/primitives/scroll-area",
    description: "Visually or semantically separates content.",
  },
  {
    title: "Tabs",
    href: "/docs/primitives/tabs",
    description:
      "A set of layered sections of content—known as tab panels—that are displayed one at a time.",
  },
  {
    title: "Tooltip",
    href: "/docs/primitives/tooltip",
    description:
      "A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.",
  },
];

export default function NavigationMenuDemo() {
  return (
    <NavigationMenu viewport={false}>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Home</NavigationMenuTrigger>

          <NavigationMenuContent>
            <ul className="grid grid-cols-[.75fr_1fr] md:w-[400px] lg:w-[500px] xl:w-[600px]">
              <li className="row-span-3 grid space-y-2">
                <NavigationMenuLink asChild>
                  <Link
                    href="#"
                    className="h-full w-full bg-linear-to-b from-muted/50 to-muted/30"
                  >
                    <div className="text-lg font-medium mb-auto">Shopwave</div>
                    <p className="leading-none text-sm text-muted-foreground">
                      Building beautiful UIs with Shadcn components and
                      Tailwindcss
                    </p>
                  </Link>
                </NavigationMenuLink>
              </li>

              <ListItem href="#" title="Introduction">
                Get started with Shadcn/ui
              </ListItem>

              <ListItem href="#" title="Installation">
                Ease to install instructions.
              </ListItem>

              <ListItem href="#" title="Documentation">
                Learn everything you need from our documentation which is
                special designed to meet your needs
              </ListItem>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* components */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Comonents</NavigationMenuTrigger>

          <NavigationMenuContent>
            <ul className="grid grid-cols-2 md:w-[400px] lg:w-[500px] xl:w-[600px]">
              {components.map((cmp, indx) => {
                return (
                  <ListItem key={indx} href={cmp.href} title={cmp.title}>
                    {cmp.description}
                  </ListItem>
                );
              })}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* List */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>List</NavigationMenuTrigger>

          <NavigationMenuContent>
            <ul className="w-[300px] grid">
              <li className="text-muted-foreground text-sm">
                <NavigationMenuLink asChild>
                  <Link href="">
                    <div className="font-medium">Documentation</div>
                    <p className="leading-none">
                      Read our documentation for more information.
                    </p>
                  </Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="">
                    <div className="font-medium">Components</div>
                    <p className="leading-none">
                      Explore our diverse range of components
                    </p>
                  </Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="">
                    <div className="font-medium">Blog</div>
                    <p className="leading-none">
                      Read our blog for full list of blog posts.
                    </p>
                  </Link>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Docs */}
        <NavigationMenuItem>
          <NavigationMenuLink asChild style={navigationMenuTriggerStyle()}>
            <Link href="#">Docs</Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        {/* Simple */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Simple</NavigationMenuTrigger>

          <NavigationMenuContent>
            <ul className="w-[200px]">
              <li>
                <NavigationMenuLink asChild>
                  <Link href="#">Components</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="#">Documentation</Link>
                </NavigationMenuLink>
                <NavigationMenuLink asChild>
                  <Link href="#">Blog</Link>
                </NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* with icons */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>With Icons</NavigationMenuTrigger>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

export function ListItem({
  href,
  title,
  children,
  ...props
}: React.ComponentPropsWithoutRef<"li"> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="font-medium text-sm"> {title} </div>
          <p className="leading-none text-sm text-muted-foreground line-clamp-2">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
