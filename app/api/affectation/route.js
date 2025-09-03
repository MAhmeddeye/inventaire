import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { checkStockCritique } from '@/lib/alertes';

export async function POST(request) {
  const { idEmploye, idMateriel } = await request.json();

  try {

     const materiel = await prisma.materiel.findUnique({
      where: { id: idMateriel },
      include: { employe: true },
    });

    const updatedMateriel = await prisma.materiel.update({
      where: { id: idMateriel },
      data: {
        idEmploye,
        dateAffectation: new Date(),
        disponibilite: "affecté",
      },
      include: {
        employe: true, 
      },
    });

    if (materiel.etat === "en panne") {
      await prisma.notification.create({
        data: {
          message: `⚠️ Le matériel ${materiel.reference} en panne a été affecté à ${updatedMateriel.employe.nom}`,
          type: "materiel_panne",
        },
      });
    }

    // Vérifier le stock critique de la catégorie
    await checkStockCritique();

    return NextResponse.json({ message: 'Affectation créée', materiel: updatedMateriel });
  } catch (error) {
    console.error('Erreur lors de l\'affectation:', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
