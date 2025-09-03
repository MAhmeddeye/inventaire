'use client';

import { useState, useEffect } from 'react';
import { PencilIcon, TrashIcon, PlusIcon, MagnifyingGlassIcon  } from '@heroicons/react/24/outline';

// Composant principal de la page des catégories
export default function CategoriesPage(){
    const [categories, setCategories] = useState([]);// Stocke toutes les catégories récupérées depuis l'API
    const [showModal, setShowModal] = useState(false);// Contrôle l'affichage du modal d'ajout
    const [categorie, setCategorie] = useState({
    libele: '',
  });// Stocke les données du formulaire d'ajout
  const [selectedCategorie, setSelectedCategorie] = useState(null);// Stocke la catégorie sélectionnée pour modification
  const [isModalOpen, setIsModalOpen] = useState(false); // Contrôle l'affichage du modal de modification
  const [page, setPage] = useState(1); // Numéro de page pour la pagination
  const itemsPerPage = 5;  // Nombre d'éléments par page
  const [searchTerm, setSearchTerm] = useState("");

  // useEffect pour récupérer les catégories
  useEffect(() => {
    fetch('/api/categorie')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  // Filtre les catégories selon le terme de recherche
  const filteredCategories = categories.filter(cat =>
    cat.libele.toLowerCase().includes(searchTerm.toLowerCase())
   );

   // Calcul du nombre total de pages pour la pagination
  const totalPages = Math.ceil(filteredCategories.length / itemsPerPage);
  // Sélectionne les catégories à afficher sur la page courante
  const currentCategories = filteredCategories.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  // Ouvre le modal de modification et charge les données de la catégorie
  function openEditModal(categorie) {
    setSelectedCategorie(categorie);
    setIsModalOpen(true);
  }

  // Gestion de la modification dans le formulaire de modification
  function handleChangeEdit(e) {
    const { name, value } = e.target;
    setSelectedCategorie(prev => ({
      ...prev,
      [name]:value,
    }));
  }

  // Gestion de l'ajout dans le formulaire d'ajout
  function handleChange(e) {
    const { name, value } = e.target;
    setCategorie(prev => ({
      ...prev,
      [name]: value,
    }));
  }

  // Supprime une catégorie après confirmation de l'utilisateur
  async function handleDelete(id) {
    if (confirm('Voulez-vous vraiment supprimer cette catégorie ?')) {
      const res = await fetch(`/api/categorie/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        alert('Catégorie supprimé avec succès !');
        // Met à jour la liste localement pour ne plus afficher la catégorie supprimée
        setCategories(prev => prev.filter(cat => cat.id !== id));
      } else {
        alert('Erreur lors de la suppression.');
      }
    }
  }

  // Soumet le formulaire de modification d'une catégorie
  async function handleSubmitEdit(e) {
    e.preventDefault();
    const res = await fetch(`/api/categorie/${selectedCategorie.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(selectedCategorie),
    });

    if (res.ok) {
      alert('Catégorie modifié avec succès !');
      // Met à jour la liste localement avec la catégorie modifiée
      const updatedList = categories.map(cat =>
        cat.id === selectedCategorie.id ?  selectedCategorie : cat);
      setCategories(updatedList);
      setIsModalOpen(false);
    } else {
      alert('Erreur lors de la modification.');
    }
  }

  // Soumet le formulaire d'ajout d'une nouvelle catégorie
  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch('/api/categorie', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(categorie),
    });

    if (res.ok) {
      alert('Categorie ajouté avec succès !');
      setShowModal(false);  // Ferme le modal d'ajout
      const updatedCategories = await (await fetch('/api/categorie')).json();
      setCategories(updatedCategories);// Met à jour la liste des catégories
      // Réinitialise le formulaire
      setCategorie({
        libele: '',
      });
    } else {
    const errorData = await res.json();
    alert(errorData.error || "Erreur lors de l'ajout.");
  }
  }

    return  (  
        <div className="bg-blue-50 min-h-screen p-6">
        <h1 className="text-3xl font-bold text-blue-900 mb-4">Catégories</h1>
  
        {/* Container blanc pour bouton + table */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {/* Bouton Ajouter */}
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              Ajouter une catégorie
            </button>
          </div>
         {/* Barre de recherche */}
        <div className="relative w-106 mb-8">
        <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-2.5"  />
         <input
             type="text"
             placeholder="Rechercher par libelé..."
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="w-full h-8 px-3 pl-9 border border-gray-300 rounded-md shadow-sm text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none"
        />
        </div>

        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Libele</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Nombre de materiel</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Nombre de materiel disponible</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
           {currentCategories.map(cat => (
            <tr key={cat.id} className="hover:bg-gray-50" >
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">{cat.libele}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">{cat._count?.materiel ?? 0}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">{cat.disponibles ?? 0}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-700"> 
                  <button
                  onClick={() => openEditModal(cat)}
                  className="text-blue-600 hover:text-blue-800 p-1 rounded"
                  aria-label="Modifier categorie"
                >
                  <PencilIcon className="h-5 w-5 inline-block" />
                  </button>{' '}
                    |{' '}
                <button
                   onClick={() => handleDelete(cat.id)}
                   className="text-red-600 hover:text-red-800 p-1 rounded"
                   aria-label="Supprimer matériel"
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

         {/* Modal ajouter */}
        {showModal && (
           <div className="fixed top-0 left-0 w-full z-50">
            <div className="mt-6 flex justify-center">
              <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md flex flex-col max-h-[80vh]">
                <h2 className="text-xl font-semibold mb-4 flex-shrink-0">Nouvelle Catégorie</h2>
                <form onSubmit={handleSubmit} className="overflow-y-auto pr-2 flex-1">
                  <label className="block mb-2 font-medium">Libele</label>
                  <input
                  type="text"
                  name="libele"
                  value={categorie.libele}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded p-2 mb-4"
                  required
                 />
             
             <div className="flex justify-end space-x-4">
             <button type="button" onClick={() => setShowModal(false)} className="px-4 py-2 border rounded">
                Annuler
              </button>
             <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700">
                 Ajouter
             </button>
             </div>
            </form>
            </div>
            </div>
      </div>
    )
  }

  {/* Modal modifier */}
  {isModalOpen && selectedCategorie && (
    <div className="fixed top-0 left-0 w-full z-50">
      <div className="mt-6 flex justify-center">
        <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
          <h2 className="text-xl font-semibold mb-4">Modifier la catégorie</h2>
          <form onSubmit={handleSubmitEdit}>
             <label className="block mb-2 font-medium">Libele</label>
              <input
               type="text"
               name="libele"
               value={selectedCategorie.libele ?? ''}
               onChange={handleChangeEdit}
               className="w-full border border-gray-300 rounded p-2 mb-4"
               />

           <div className="flex justify-end space-x-4">
             <button type="button" onClick={() => setIsModalOpen(false)} className="px-4 py-2 border rounded">
                Annuler
              </button>
             <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700">
                 Modifier
             </button>
             </div>
        </form>
        </div>
        </div>
      </div>
    )
  }
</div>)}