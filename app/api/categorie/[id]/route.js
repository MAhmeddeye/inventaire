import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';


export async function PUT(request, { params }) {
  const id = parseInt(params.id);

  try {
    const data = await request.json(); 

    const updatedCategorie = await prisma.categorie.update({
      where: { id },
      data: {
        libele: data.libele,
      },
    });

    return NextResponse.json({ message: 'Categorie mis à jour', categorie: updatedCategorie }, { status: 200 });
  } catch (error) {
    console.error('Erreur lors de la mise à jour de la categorie :', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}


export async function DELETE(request, { params }) {
  const id = parseInt(params.id);

  try {
    await prisma.categorie.delete({
      where: { id },
    });

   await prisma.materiel.deleteMany({
        where: {
             idCategorie: id 
            },
    })

    return NextResponse.json({ message: 'Categorie supprimé' }, { status: 200 });
  } catch (error) {
    console.error('Erreur lors de la suppression :', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}