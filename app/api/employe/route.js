import { NextResponse } from "next/server";
import { prisma } from '@/lib/prisma';

export async function GET() {
  const employes = await prisma.employee.findMany();
  return NextResponse.json(employes);
}

export async function POST(request) {
  const data = await request.json();

  const nouveauEmploye = await prisma.employee.create({
    data: {
      nom: data.nom,
      prenom: data.prenom,
      email: data.email,
      poste: data.poste,
    },
  });

  return NextResponse.json(nouveauEmploye, { status: 201 });
}