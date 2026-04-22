import Link from "next/link";
import { Star } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type Collection = {
  id: string;
  name: string;
  description: string;
  isFavorite: boolean;
  itemCount: number;
};

export function CollectionCard({ collection }: { collection: Collection }) {
  return (
    <Link
      href={`/collections/${collection.id}`}
      className="group focus-visible:outline-none"
    >
      <Card
        size="sm"
        className="h-full transition group-hover:ring-foreground/25 group-focus-visible:ring-2 group-focus-visible:ring-ring"
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-1.5">
            <span className="truncate">{collection.name}</span>
            {collection.isFavorite && (
              <Star className="size-3.5 shrink-0 fill-amber-400 text-amber-400" />
            )}
          </CardTitle>
          <CardDescription>{collection.itemCount} items</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {collection.description}
          </p>
        </CardContent>
      </Card>
    </Link>
  );
}
