import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { checkStockCritique } from '@/lib/alertes';

export async function GET(request, { params }) {
  const id = parseInt(params.id);

  const materiel = await prisma.materiel.findUnique({
    where: { id },
  });

  if (!materiel) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  return NextResponse.json(materiel);
}

export async function PUT(request, { params }) {
  const id = parseInt(params.id);

  try {
    const data = await request.json(); 

    const updatedMateriel = await prisma.materiel.update({
      where: { id },
      data: {
        reference: data.reference,
        designation: data.designation,
        etat: data.etat,
        disponibilite: data.disponibilite,
        idCategorie: data.idCategorie,
        dateAchat: data.dateAchat,
        idEmploye: data.idEmploye,
      },
    });

    // Vérifier le stock critique de la catégorie
    await checkStockCritique();

    return NextResponse.json({ message: 'Matériel mis à jour', materiel: updatedMateriel }, { status: 200 });
  } catch (error) {
    console.error('Erreur lors de la mise à jour du matériel :', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const id = parseInt(params.id);

  try {
    await prisma.materiel.delete({
      where: { id },
    });
    return NextResponse.json({ message: 'Matériel supprimé' }, { status: 200 });
  } catch (error) {
    console.error('Erreur lors de la suppression :', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}
