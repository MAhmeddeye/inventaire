import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET(request, { params }) {
  const id = parseInt(params.id);

  const employe = await prisma.employee.findUnique({
    where: { id },
  });

  if (!employe) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  return NextResponse.json(employe);
}

export async function PUT(request, { params }) {
  const id = parseInt(params.id);

  try {
    const data = await request.json(); 

    const updatedEmploye = await prisma.employee.update({
      where: { id },
      data: {
        nom: data.nom,
        prenom: data.prenom,
        email: data.email,
        poste: data.poste,
      },
    });

    return NextResponse.json({ message: 'Employé mis à jour', employe: updatedEmploye }, { status: 200 });
  } catch (error) {
    console.error('Erreur lors de la mise à jour de l\'employé :', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  const id = parseInt(params.id);
  try { 
    await prisma.materiel.updateMany({
     where: { idEmploye: id },
     data: {
       idEmploye: null,
       disponibilite: "disponible",
      },
     });

    await prisma.employee.delete({
      where: { id },
    });
    return NextResponse.json({ message: 'Employé supprimé' }, { status: 200 });
  } catch (error) {
    console.error('Erreur lors de la suppression :', error);
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 });
  }
}