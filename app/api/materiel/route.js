import { NextResponse } from "next/server";
import { prisma } from '@/lib/prisma';

export async function GET(){   
  const materiels = await prisma.Materiel.findMany({
    include: {
      categorie: true, 
      employe: true, 
    },
  });
  return NextResponse.json(materiels);
}

export async function POST(request) {
  const data = await request.json();

  // Si le matériel est marqué comme "affecté", on associe l'idEmploye et on enregistre la date d'affectation,
  // sinon les deux valeurs restent null
  const employeId = data.disponibilite === "affecté" ? data.idEmploye || null : null;
  const dateAffectation = data.disponibilite === "affecté" ? new Date() || null : null;

  const nouveauMateriel = await prisma.Materiel.create({
    data: {
      reference: data.reference,
      designation: data.designation,
      etat: data.etat,
      disponibilite: data.disponibilite,
      idCategorie: data.idCategorie,
      idEmploye: employeId,
      dateAchat: new Date(data.dateAchat), 
      dateAffectation: dateAffectation,
    },
  });

  return NextResponse.json(nouveauMateriel, { status: 201 });
}
