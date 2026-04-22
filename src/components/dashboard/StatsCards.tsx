import { FileText, Folder, Star, Sparkles, type LucideIcon } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import {
  mockCollections,
  mockItemTypeCounts,
  mockItems,
} from "@/lib/mock-data";

type Stat = {
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
};

const totalItems = Object.values(mockItemTypeCounts).reduce(
  (sum, n) => sum + n,
  0,
);
const totalCollections = mockCollections.length;
const totalFavoriteItems = mockItems.filter((i) => i.isFavorite).length;
const totalFavoriteCollections = mockCollections.filter(
  (c) => c.isFavorite,
).length;

const stats: Stat[] = [
  { label: "Items", value: totalItems, icon: FileText, color: "#3b82f6" },
  {
    label: "Collections",
    value: totalCollections,
    icon: Folder,
    color: "#10b981",
  },
  {
    label: "Favorite Items",
    value: totalFavoriteItems,
    icon: Star,
    color: "#f59e0b",
  },
  {
    label: "Favorite Collections",
    value: totalFavoriteCollections,
    icon: Sparkles,
    color: "#ec4899",
  },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <Card key={label} size="sm">
          <CardContent>
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate text-xs text-muted-foreground">
                  {label}
                </p>
                <p className="mt-1 text-2xl font-semibold tabular-nums">
                  {value}
                </p>
              </div>
              <div
                className="flex size-9 shrink-0 items-center justify-center rounded-md"
                style={{ backgroundColor: `${color}1a`, color }}
              >
                <Icon className="size-4" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
