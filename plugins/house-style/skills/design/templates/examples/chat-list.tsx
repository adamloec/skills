"use client";

import { Fragment } from "react";
import Link from "next/link";
import { MoreHorizontal, Pin, Share2, Trash2, Type } from "lucide-react";
import { ChatListItem } from "@/ui/components/chat/chat-list-item";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/ui/components/dropdown-menu";
import type { ChatListEntry } from "./sample-data";

/**
 * The sidebar's chats: a heading, pinned chats under a pin, then the rest by day, each row ending
 * in its status mark and a menu revealed on hover. It scrolls on its own, with no scrollbar.
 */
export function ChatList({ chats, activeId }: { chats: ChatListEntry[]; activeId?: string }) {
  const sections = [
    { key: "pinned", heading: "Pinned", rows: chats.filter((c) => c.pinned) },
    ...(["Today", "Yesterday", "Previous 7 days"] as const).map((day) => ({
      key: day,
      heading: day,
      rows: chats.filter((c) => !c.pinned && c.day === day),
    })),
  ].filter((section) => section.rows.length > 0);

  return (
    <>
      <div className="flex h-9 shrink-0 items-center pr-2 pl-4.5">
        <span className="flex-1 text-[12px] font-medium text-muted-foreground">Chats</span>
      </div>
      <div className="scrollbar-none min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-3">
        {sections.map((section) => (
          <Fragment key={section.key}>
            <p className="flex items-center gap-1.5 px-2.5 pt-3 pb-1 text-[11.5px] text-muted-foreground">
              {section.key === "pinned" && <Pin className="size-3" aria-hidden />}
              {section.heading}
            </p>
            {section.rows.map((chat) => (
              <ChatListItem
                key={chat.id}
                title={chat.title}
                href={`/preview/chat`}
                linkComponent={Link}
                active={chat.id === activeId}
                unread={chat.unread}
                state={chat.state}
                menu={
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button
                        type="button"
                        aria-label={`More for ${chat.title}`}
                        className="flex size-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <MoreHorizontal className="size-3.5" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" side="right">
                      <DropdownMenuItem>
                        <Pin />
                        {chat.pinned ? "Unpin" : "Pin"}
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Type />
                        Rename
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Share2 />
                        Share
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem variant="destructive">
                        <Trash2 />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                }
              />
            ))}
          </Fragment>
        ))}
      </div>
    </>
  );
}
