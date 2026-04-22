import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("Testing database connection...");

  const [{ now }] = await prisma.$queryRaw<
    { now: Date }[]
  >`SELECT NOW() as now`;
  console.log(`  ✓ Connected. Server time: ${now.toISOString()}`);

  const counts = {
    users: await prisma.user.count(),
    itemTypes: await prisma.itemType.count(),
    items: await prisma.item.count(),
    collections: await prisma.collection.count(),
    tags: await prisma.tag.count(),
  };
  console.log("\nRow counts:");
  for (const [model, count] of Object.entries(counts)) {
    console.log(`  ${model.padEnd(12)} ${count}`);
  }

  const systemTypes = await prisma.itemType.findMany({
    where: { isSystem: true },
    orderBy: { name: "asc" },
  });
  console.log(`\nSystem item types (${systemTypes.length}):`);
  for (const t of systemTypes) {
    console.log(`  ${t.name.padEnd(10)} ${t.color}  icon=${t.icon}`);
  }

  console.log("\n✓ Database test complete.");
}

main()
  .catch((e) => {
    console.error("✗ Database test failed:");
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
