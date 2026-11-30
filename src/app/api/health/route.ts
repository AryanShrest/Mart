import { prisma } from "@/lib/prisma";

export async function GET() {
  const response = {
    service: "mart",
    framework: "nextjs",
    database: "prisma",
    checkedAt: new Date().toISOString(),
  };

  if (!process.env.DATABASE_URL?.trim()) {
    return Response.json(
      {
        ...response,
        status: "pending",
        databaseStatus: "not_configured",
        message: "Add DATABASE_URL to .env to connect Supabase.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }

  try {
    await prisma.$queryRaw`SELECT 1`;

    return Response.json(
      { ...response, status: "ok", databaseStatus: "connected" },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error(
      "Database health check failed.",
      error instanceof Error ? error.name : "UnknownError",
    );

    return Response.json(
      {
        ...response,
        status: "unavailable",
        databaseStatus: "connection_failed",
        message: "Check DATABASE_URL and the Supabase database settings.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
}
