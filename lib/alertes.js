import { prisma } from "@/lib/prisma";

export async function checkStockCritique() {
  // Récupérer toutes les catégories
  const categories = await prisma.categorie.findMany({
    include: {
      materiel: true,
    },
  });

  for (const cat of categories) {
    // Compter le nombre de matériels disponibles
    const disponibles = cat.materiel.filter(m => m.disponibilite === "disponible").length;

    if (disponibles < 5) {
      // Vérifier si une notif existe déjà pour éviter les doublons
      const exist = await prisma.notification.findFirst({
        where: {
          type: "stock_critique",
          idCategorie: cat.id
        },
      });

      if (!exist) {
        await prisma.notification.create({
          data: {
            message: `⚠️ Attention : la catégorie ${cat.libele} a un stock disponible inférieur à 5.`,
            type: "stock_critique",
            idCategorie: cat.id,
          },
        });
      }
    }
  }
}