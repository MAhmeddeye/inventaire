import { NextResponse } from "next/server";
import { prisma } from '@/lib/prisma';

export async function GET() {
  const categories = await prisma.categorie.findMany({
    include: {
        _count: {
          select: { materiel: true },
        },
        materiel: true, // pour récupérer les matériels et compter les disponibles
      },
  });

  // Ajouter le nombre de disponibles dans chaque catégorie
  const categoriesAvecDispo = categories.map(cat => ({
    ...cat,
    disponibles: cat.materiel.filter(m => m.disponibilite === "disponible").length,
  }));
  return NextResponse.json(categoriesAvecDispo);
}


export async function POST(request) {
  const data = await request.json();

  const categorie = await prisma.categorie.findFirst({
    where: {
      libele: data.libele
    }
  })
  if (categorie){
        return NextResponse.json({ error: 'catégorie déjà existe ' }, { status: 400 });
  }
  const nouvelleCategorie = await prisma.categorie.create({
    data: {
      libele: data.libele,
    },
  });

  return NextResponse.json(nouvelleCategorie, { status: 201 });
}
