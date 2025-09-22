import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/components/ui/context-menu";
import { CommandIcon } from "lucide-react";

export function ContextMenuDemo() {
  return (
    <ContextMenu>
      <ContextMenuTrigger className="w-96 h-48 border rounded-lg border-dotted grid place-content-center">
        Right click over here
      </ContextMenuTrigger>

      <ContextMenuContent className="w-52">
        <ContextMenuItem inset>
          Back
          <ContextMenuShortcut>
            <CommandIcon />
            {"["}
          </ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem inset disabled>
          Forward
          <ContextMenuShortcut>
            <CommandIcon />
            {"]"}
          </ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem inset>
          Reload
          <ContextMenuShortcut>
            <CommandIcon />R
          </ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger inset>More Tools</ContextMenuSubTrigger>

          <ContextMenuSubContent>
            <ContextMenuItem>Save page...</ContextMenuItem>
            <ContextMenuItem>Create shortcut...</ContextMenuItem>
            <ContextMenuItem>Name window...</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem>Developer Tools...</ContextMenuItem>
            <ContextMenuSeparator />
            <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
        <ContextMenuSeparator />

        <ContextMenuCheckboxItem checked>
          Show Bookmarks
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem>Show Full URLs</ContextMenuCheckboxItem>
        <ContextMenuSeparator />

        <ContextMenuRadioGroup value="richard">
          <ContextMenuLabel>People</ContextMenuLabel>
          <ContextMenuRadioItem value="alex">Alex Urassa</ContextMenuRadioItem>
          <ContextMenuRadioItem value="richard">Richard Urassa</ContextMenuRadioItem>
          <ContextMenuRadioItem value="thomas">Thomas Nyakia</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </ContextMenuContent>
    </ContextMenu>
  );
}
