import Link from "next/link";
import { Pin, Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  ITEM_TYPE_COLORS,
  ITEM_TYPE_ICONS,
  type ItemTypeName,
} from "@/lib/constants/item-types";
import { mockItemTypes } from "@/lib/mock-data";

type Item = {
  id: string;
  title: string;
  description?: string | null;
  isFavorite: boolean;
  isPinned: boolean;
  itemTypeId: string;
  tags?: string[];
  updatedAt: Date;
};

const typeNameById = new Map(mockItemTypes.map((t) => [t.id, t.name]));

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

export function ItemRow({ item }: { item: Item }) {
  const typeName = (typeNameById.get(item.itemTypeId) ??
    "snippet") as ItemTypeName;
  const Icon = ITEM_TYPE_ICONS[typeName];
  const color = ITEM_TYPE_COLORS[typeName];

  return (
    <Link
      href={`/items/${item.id}`}
      className="group relative flex items-start gap-3 overflow-hidden rounded-lg bg-card p-3 pl-5 ring-1 ring-foreground/10 transition hover:ring-foreground/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-1"
        style={{ backgroundColor: color }}
      />
      <div
        className="flex size-9 shrink-0 items-center justify-center rounded-md"
        style={{ backgroundColor: `${color}1a`, color }}
      >
        <Icon className="size-4" />
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-sm font-medium">{item.title}</span>
          {item.isPinned && (
            <Pin className="size-3 shrink-0 text-muted-foreground" />
          )}
          {item.isFavorite && (
            <Star className="size-3 shrink-0 fill-amber-400 text-amber-400" />
          )}
        </div>
        {item.description && (
          <p className="truncate text-xs text-muted-foreground">
            {item.description}
          </p>
        )}
        {item.tags && item.tags.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {item.tags.map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
      <span className="shrink-0 text-xs text-muted-foreground">
        {dateFormatter.format(item.updatedAt)}
      </span>
    </Link>
  );
}
