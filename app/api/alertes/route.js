import { prisma } from "@/lib/prisma";

export async function GET() {
  // Récupérer notifications non lues
  const notifications = await prisma.notification.findMany({
    where: { lu: false },
    orderBy: { createdAt: "desc" },
  });

  return new Response(JSON.stringify(notifications));
}