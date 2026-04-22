"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Folder, Settings, Star } from "lucide-react";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import {
  ITEM_TYPE_COLORS,
  ITEM_TYPE_ICONS,
  ITEM_TYPE_LABELS,
  ITEM_TYPE_ORDER,
} from "@/lib/constants/item-types";
import { cn } from "@/lib/utils";
import {
  mockCollections,
  mockItemTypeCounts,
  mockUser,
} from "@/lib/mock-data";

const favoriteCollections = mockCollections.filter((c) => c.isFavorite);
const recentCollections = [...mockCollections]
  .filter((c) => !c.isFavorite)
  .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime())
  .slice(0, 5);

function getUserInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="offcanvas">
      <SidebarContent>
        <SidebarGroup>
          <Collapsible defaultOpen className="group/types">
            <CollapsibleTrigger asChild>
              <SidebarGroupLabel
                asChild
                className="cursor-pointer hover:text-sidebar-foreground"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between"
                >
                  <span>Types</span>
                  <ChevronDown className="size-4 transition-transform duration-200 group-data-[state=closed]/types:-rotate-90" />
                </button>
              </SidebarGroupLabel>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <SidebarGroupContent>
                <SidebarMenu>
                  {ITEM_TYPE_ORDER.map((type) => {
                    const Icon = ITEM_TYPE_ICONS[type];
                    const href = `/items/${type}s`;
                    const count =
                      mockItemTypeCounts[
                        type as keyof typeof mockItemTypeCounts
                      ] ?? 0;
                    return (
                      <SidebarMenuItem key={type}>
                        <SidebarMenuButton
                          asChild
                          tooltip={ITEM_TYPE_LABELS[type]}
                          isActive={pathname === href}
                        >
                          <Link href={href}>
                            <Icon
                              style={{ color: ITEM_TYPE_COLORS[type] }}
                            />
                            <span>{ITEM_TYPE_LABELS[type]}</span>
                          </Link>
                        </SidebarMenuButton>
                        <SidebarMenuBadge>{count}</SidebarMenuBadge>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </CollapsibleContent>
          </Collapsible>
        </SidebarGroup>

        <SidebarGroup>
          <Collapsible defaultOpen className="group/collections">
            <CollapsibleTrigger asChild>
              <SidebarGroupLabel
                asChild
                className="cursor-pointer hover:text-sidebar-foreground"
              >
                <button
                  type="button"
                  className="flex w-full items-center justify-between"
                >
                  <span>Collections</span>
                  <ChevronDown className="size-4 transition-transform duration-200 group-data-[state=closed]/collections:-rotate-90" />
                </button>
              </SidebarGroupLabel>
            </CollapsibleTrigger>
            <CollapsibleContent className="flex flex-col gap-4">
              {favoriteCollections.length > 0 && (
                <SidebarGroupContent>
                  <div className="mb-1 px-2 text-[10px] font-semibold tracking-wider text-sidebar-foreground/50">
                    FAVORITES
                  </div>
                  <SidebarMenu>
                    {favoriteCollections.map((collection) => {
                      const href = `/collections/${collection.id}`;
                      return (
                        <SidebarMenuItem key={collection.id}>
                          <SidebarMenuButton
                            asChild
                            tooltip={collection.name}
                            isActive={pathname === href}
                          >
                            <Link href={href}>
                              <Folder className="text-sidebar-foreground/70" />
                              <span>{collection.name}</span>
                            </Link>
                          </SidebarMenuButton>
                          <SidebarMenuBadge>
                            <Star
                              className={cn(
                                "size-3.5",
                                "fill-amber-400 text-amber-400",
                              )}
                            />
                          </SidebarMenuBadge>
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              )}

              {recentCollections.length > 0 && (
                <SidebarGroupContent>
                  <div className="mb-1 px-2 text-[10px] font-semibold tracking-wider text-sidebar-foreground/50">
                    RECENT
                  </div>
                  <SidebarMenu>
                    {recentCollections.map((collection) => {
                      const href = `/collections/${collection.id}`;
                      return (
                        <SidebarMenuItem key={collection.id}>
                          <SidebarMenuButton
                            asChild
                            tooltip={collection.name}
                            isActive={pathname === href}
                          >
                            <Link href={href}>
                              <Folder className="text-sidebar-foreground/70" />
                              <span>{collection.name}</span>
                            </Link>
                          </SidebarMenuButton>
                          <SidebarMenuBadge>
                            {collection.itemCount}
                          </SidebarMenuBadge>
                        </SidebarMenuItem>
                      );
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              )}
            </CollapsibleContent>
          </Collapsible>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <div className="flex items-center gap-2 p-1">
          <Avatar className="size-8">
            <AvatarImage src={undefined} alt={mockUser.name ?? ""} />
            <AvatarFallback className="text-xs">
              {getUserInitials(mockUser.name ?? "?")}
            </AvatarFallback>
          </Avatar>
          <div className="flex min-w-0 flex-1 flex-col">
            <span className="truncate text-sm font-medium">
              {mockUser.name}
            </span>
            <span className="truncate text-xs text-sidebar-foreground/60">
              {mockUser.email}
            </span>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Settings"
            className="shrink-0"
          >
            <Settings />
          </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
