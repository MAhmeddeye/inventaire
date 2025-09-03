'use client';

import { useState, useEffect } from 'react';
import { TrashIcon, PlusIcon, MagnifyingGlassIcon} from '@heroicons/react/24/outline';

// Type pour un matériel
type Materiel = {
  id: number;
  reference: string;
  designation: string;
  idEmploye?: number | null;
  categorie?: { libele: string };
  employe?: { id: number; nom: string; email: string };
  dateAffectation?: string;
};

// Type pour un employé
type Employe = {
  id: number;
  nom: string;
  email: string;
};

export default function AffectationsPage() {
  const [materiels, setMateriels] = useState<Materiel[]>([]);  // liste des matériels
  const [employes, setEmployes] = useState<Employe[]>([]); // liste des employés
  const [showModal, setShowModal] = useState(false); // contrôle d’affichage du modal
  const [selectedEmployeId, setSelectedEmployeId] = useState(''); // employé choisi
  const [selectedMaterielId, setSelectedMaterielId] = useState(''); // matériel choisi
  const [page, setPage] = useState(1); // pagination
  const itemsPerPage = 5; // éléments par page
  const [searchTerm, setSearchTerm] = useState(""); // recherche texte

  // Chargement initial des données depuis l’API
  useEffect(() => {
    fetch('/api/materiel').then(res => res.json()).then(data => setMateriels(data));
    fetch('/api/employe').then(res => res.json()).then(data => setEmployes(data));
  }, []);

  // Séparation des matériels affectés et non affectés
  const materielsNonAffectes = materiels.filter(mat => !mat.idEmploye);
  const materielsAffectes = materiels.filter(mat => mat.idEmploye);

  
  // Filtrage sur employé, matériel ou date
  const filteredMateriels = materielsAffectes.filter(mat =>
    (mat.employe?.nom?.toLowerCase().includes(searchTerm.toLowerCase()) ||
     mat.employe?.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
     mat.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
     mat.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
     (mat.dateAffectation && mat.dateAffectation.includes(searchTerm)))
  );

   // Pagination
  const totalPages = Math.ceil(filteredMateriels.length / itemsPerPage);
  const currentMateriels = filteredMateriels.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  
  
  // Fonction pour supprimer l'affectation d'un matériel
   const handleDelete = async (id: number) => {
     const confirmed = window.confirm(
    "Voulez-vous vraiment supprimer cette affectation ?"
  );

  if (!confirmed) return; 
    try {
    const res = await fetch(`/api/materiel/${id}`, {
      method: "PUT", 
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        idEmploye: null,        // on libère l'affectation
        disponibilite: "disponible" // on remet disponible
      }),
    });

    if (res.ok) {
      alert("Affectation supprimée avec succès");
      const updatedMateriels = await (await fetch('/api/materiel')).json();
      setMateriels(updatedMateriels); // refresh des données
    } else {
      console.error("Erreur lors de la suppression de l'affectation");
    }
  } catch (error) {
    console.error("Erreur réseau :", error);
  }
   };

  // Fonction ajout d’une affectation
  async function handleAffecter(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    // Vérification qu’un employé et matériel sont choisis
    if (!selectedEmployeId || !selectedMaterielId) {
      alert('Veuillez choisir un employé et un matériel');
      return;
    }

    const res = await fetch('/api/affectation', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        idEmploye: parseInt(selectedEmployeId),
        idMateriel: parseInt(selectedMaterielId),
      }),
    });
 
    // Si succès → fermer modal + reset + recharger matériels
    if (res.ok) {
      alert('Affectation réussie !');
      setShowModal(false);
      const updatedMateriels = await (await fetch('/api/materiel')).json();
      setMateriels(updatedMateriels);
      setSelectedEmployeId('');
      setSelectedMaterielId('');
    } else {
      alert('Erreur lors de l\'affectation');
    }
  }

  return (
    <div className="bg-blue-50 min-h-screen p-6">
      <h1 className="text-3xl font-bold text-blue-900 mb-4">Affectations</h1>

      {/* Container blanc pour bouton + table */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        {/* Bouton Ajouter */}
        <div className="flex justify-end mb-4">
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Ajouter une affectation
          </button>
        </div>
       {/* 🔍 Barre de recherche */}
       <div className="relative w-106 mb-8">
        <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
        <input
          type="text"
          placeholder="Rechercher par employé, matériel ou date..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full h-8 px-3 pl-9 border border-gray-300 rounded-md shadow-sm text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none"
        />
        </div>

        {/* Table */}
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Référence</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Désignation</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Catégorie</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Employé</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Date</th>
              <th className="px-6 py-3 text-center text-xs font-bold text-black-900 tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {currentMateriels.map(mat => (
              <tr key={mat.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{mat.reference}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{mat.designation}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{mat.categorie?.libele}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{mat.employe ? `${mat.employe.nom} (${mat.employe.email})` : '-'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-gray-700">{mat.dateAffectation || '-'}</td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                <button
                  onClick={() => handleDelete(mat.id)}
                  className="text-red-600 hover:text-red-800 p-1 rounded"
                  aria-label="Supprimer affectation"
                >
                <TrashIcon className="h-5 w-5" />
                </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination */}
        <div className="flex justify-end mt-4 space-x-2">
          <button
            onClick={() => setPage(prev => Math.max(prev - 1, 1))}
            disabled={page === 1}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Précédent
          </button>
          <span className="px-3 py-1 border rounded">{page}</span>
          <button
            onClick={() => setPage(prev => Math.min(prev + 1, totalPages))}
            disabled={page === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Suivant
          </button>
        </div>
      </div>

      {/* Modal ajouter*/}
      {showModal && (
         <div className="fixed top-0 left-0 w-full z-50">
          <div className="mt-6 flex justify-center">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
              <h2 className="text-xl font-semibold mb-4">Nouvelle affectation</h2>
              <form onSubmit={handleAffecter}>
                <label className="block mb-2 font-medium">Employé</label>
                <select
                  className="w-full border border-gray-300 rounded p-2 mb-4"
                  value={selectedEmployeId}
                  onChange={e => setSelectedEmployeId(e.target.value)}
                >
                  <option value="">-- Choisir un employé --</option>
                  {employes.map(emp => (
                    <option key={emp.id} value={emp.id}>
                      {emp.nom} ({emp.email})
                    </option>
                  ))}
                </select>

                <label className="block mb-2 font-medium">Matériel</label>
                <select
                  className="w-full border border-gray-300 rounded p-2 mb-4"
                  value={selectedMaterielId}
                  onChange={e => setSelectedMaterielId(e.target.value)}
                >
                  <option value="">-- Choisir un matériel --</option>
                  {materielsNonAffectes.map(mat => (
                    <option key={mat.id} value={mat.id}>
                      {mat.reference} - {mat.designation}
                    </option>
                  ))}
                </select>

                <div className="flex justify-end space-x-4">
                  <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded">
                    Annuler
                  </button>
                  <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700">
                    Affecter
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
