'use client';

import { useState, useEffect } from 'react';
import { PencilIcon, TrashIcon, PlusIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

// Composant principal de la page des employés
export default function EmployesPage(){
  // États pour gérer les données et l'affichage des modals
    const [employes, setEmployes] = useState([]); // Liste de tous les employés
    const [showModal, setShowModal] = useState(false); // Contrôle l'affichage du modal d'ajout
    const [isModalOpen, setIsModalOpen] = useState(false); // Contrôle l'affichage du modal de modification
    const [selectedEmploye, setSelectedEmploye] = useState(null); // Stocke l'employé sélectionné pour modification
    const [employe, setEmploye] = useState({ // Données du formulaire d'ajout
    nom: '',
    prenom: '',
    email: '',
    poste: '',
  });
    const [searchTerm, setSearchTerm] = useState("");
    const [page, setPage] = useState(1); // Page courante pour la pagination
    const itemsPerPage = 5; // Nombre d'éléments par page

  // Récupère les employés depuis l'API
  useEffect(() => {
    fetch('/api/employe')
      .then(res => res.json())
      .then(data => setEmployes(data));
  }, []);

  // Filtrage des employés selon le nom ou l'email
  const filteredEmployes = employes.filter(emp =>
    emp.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase())
   );

  // Calcul du nombre total de pages pour la pagination
  const totalPages = Math.ceil(filteredEmployes.length / itemsPerPage);
  // Sélectionne les employés à afficher sur la page courante
  const currentEmployes = filteredEmployes.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  // Ouvre le modal de modification et charge les données de l'employé
  function openEditModal(employe) {
    setSelectedEmploye(employe);
    setIsModalOpen(true);
  }


  // Gestion des modifications dans le formulaire de modification
  function handleChangeEdit(e) {
    const { name, value } = e.target;
    setSelectedEmploye(prev => ({
      ...prev,
      [name]: value
    }));
  }

  // Gestion des modifications dans le formulaire d'ajout
   function handleChange(e) {
    const { name, value } = e.target;
    setEmploye(prev => ({
      ...prev,
      [name] : value,
    }));
  }

  // Supprime un employé après confirmation
  async function handleDelete(id) {
    if (confirm('Voulez-vous vraiment supprimer cet employé ?\nTous les matériels affectés seront libérés automatiquement.')) {
      const res = await fetch(`/api/employe/${id}`, {
        method: 'DELETE',
      });
       
      if (res.ok) {
        alert('Employé supprimé avec succès !');
        // Met à jour localement la liste des employés
        setEmployes(prev => prev.filter(emp => emp.id !== id));
      } else {
        alert('Erreur lors de la suppression.');
      }
    }
  }

  // Soumet le formulaire de modification d'un employé
  async function handleSubmitEdit(e) {
    e.preventDefault();
    const res = await fetch(`/api/employe/${selectedEmploye.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(selectedEmploye),
    });

    if (res.ok) {
      alert('Employé modifié avec succès !');
      // Met à jour localement la liste des employés
      const updatedList = employes.map(em =>
        em.id === selectedEmploye.id ?  selectedEmploye : em);
      setEmployes(updatedList);
      setIsModalOpen(false); // Ferme le modal
    } else {
      alert('Erreur lors de la modification.');
    }
  }

  // Soumet le formulaire d'ajout d'un nouvel employé
  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch('/api/employe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(employe),
    });

    if (res.ok) {
      alert('Employé ajouté avec succès !');
      setShowModal(false);
      const updatedEmployes = await (await fetch('/api/employe')).json();
      setEmployes(updatedEmployes); // Met à jour la liste des employés
      // Réinitialise le formulaire 
      setEmploye({
      nom: '',
      prenom: '',
      email: '',
      poste: '',
      });
    } else {
      alert('Erreur lors de l\'ajout.');
    }
  }
    return  (  
        <div className="bg-blue-50 min-h-screen p-6">
        <h1 className="text-3xl font-bold text-blue-900 mb-4">Employés</h1>
  
        {/* Container blanc pour bouton + table */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {/* Bouton Ajouter */}
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              Ajouter un employé
            </button>
          </div>
        {/* Barre de recherche */}
        <div className="relative w-106 mb-8">
        <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
         <input
             type="text"
             placeholder="Rechercher par nom ou email..."
             value={searchTerm}
             onChange={(e) => setSearchTerm(e.target.value)}
             className="w-full h-8 px-3 pl-9 border border-gray-300 rounded-md shadow-sm text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none"
        />
        </div>

        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Nom</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Prénom</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Poste</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
           {currentEmployes.map(emp => (
            <tr key={emp.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">{emp.nom}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">{emp.prenom}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">{emp.email}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">{emp.poste}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">
                 <button
                  onClick={() => openEditModal(emp)}
                  className="text-blue-600 hover:text-blue-800 p-1 rounded"
                  aria-label="Modifier employé"
                >
                  <PencilIcon className="h-5 w-5 inline-block" />
                  </button>{' '}
                    |{' '}
                <button
                   onClick={() => handleDelete(emp.id)}
                   className="text-red-600 hover:text-red-800 p-1 rounded"
                   aria-label="Supprimer employé"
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
         <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
          <h2 className="text-xl font-semibold mb-4">Nouvel employé</h2>
          <form onSubmit={handleSubmit}>
          <label className="block mb-2 font-medium">Nom</label>
          <input
            type="text"
            name="nom"
            value={employe.nom}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded p-2 mb-4"
            required
          />

          <label className="block mb-2 font-medium">Prénom</label>
          <input
            type="text"
            name="prenom"
            value={employe.prenom}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded p-2 mb-4"
            required
          />

          <label className="block mb-2 font-medium">Email</label>
          <input
            type="text"
            name="email"
            value={employe.email}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded p-2 mb-4"
            required
          />

          <label className="block mb-2 font-medium">Poste</label>
          <input
            type="text"
            name="poste"
            value={employe.poste}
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
  {isModalOpen && selectedEmploye && (
    <div className="fixed top-0 left-0 w-full z-50">
      <div className="mt-6 flex justify-center">
        <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
          <h2 className="text-xl font-semibold mb-4">Modifier l'employé</h2>
          <form onSubmit={handleSubmitEdit}>
             <label className="block mb-2 font-medium">Nom</label>
             <input
              type="text"
              name="nom"
              value={selectedEmploye.nom ?? ''}
              onChange={handleChangeEdit}
              className="w-full border border-gray-300 rounded p-2 mb-4"      
             />

             <label className="block mb-2 font-medium">Prénom</label>
             <input
              type="text"
              name="prenom"
              value={selectedEmploye.prenom ?? ''}
              onChange={handleChangeEdit}
              className="w-full border border-gray-300 rounded p-2 mb-4"
             />

             <label className="block mb-2 font-medium">Email</label>
             <input
              type="text"
              name="email"
              value={selectedEmploye.email ?? ''}
              onChange={handleChangeEdit}
              className="w-full border border-gray-300 rounded p-2 mb-4"
             />
  
             <label className="block mb-2 font-medium">Poste</label>
             <input
              type="text"
              name="poste"
              value={selectedEmploye.poste ?? ''}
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