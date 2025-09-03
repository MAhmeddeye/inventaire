import { prisma } from "@/lib/prisma";

export async function DELETE(request, { params }) {
  const { id } = params;

  await prisma.notification.delete({
    where: { id: Number(id) },
  });

  return new Response(JSON.stringify({ success: true }));
}
