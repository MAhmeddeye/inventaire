'use client';

import { useState, useEffect, useRef  } from 'react';
import { PencilIcon, TrashIcon, PlusIcon, AdjustmentsHorizontalIcon, CheckIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';

export default function MaterielsPage(){
  // États principaux
    const [materiels, setMateriels] = useState([]); // liste des matériels
    const [showModal, setShowModal] = useState(false); // modal ajout
    const [materiel, setMateriel] = useState({  // formulaire ajout
    reference: '',
    designation: '',
    etat: 'en bonne état',
    disponibilite: 'disponible',
    idCategorie: '',
    dateAchat: '',
    idEmploye: '',
  });
  const [categories, setCategories] = useState([]); // liste des catégories
  const [isModalOpen, setIsModalOpen] = useState(false); // modal modification
  const [selectedMateriel, setSelectedMateriel] = useState(null); // matériel sélectionné pour modification
  const [employes, setEmployes] = useState([]); // liste des employés pour affectation
  const [selectedEmployeId, setSelectedEmployeId] = useState(''); // employé sélectionné dans le formulaire
  const [open, setOpen] = useState(false);  // menu filtre principal
  const [subMenu, setSubMenu] = useState(null); // sous-menu filtre (État ou Disponibilité)
  const [filterEtat, setFilterEtat] = useState(""); // filtre État
  const [filterDisponibilite, setFilterDisponibilite] = useState(""); // filtre Disponibilité
  const [page, setPage] = useState(1); // pagination
  const itemsPerPage = 5; // nombre d'éléments par page
  const menuRef = useRef(null); // référence pour fermer le menu filtre si clic à l'extérieur
  const [searchTerm, setSearchTerm] = useState(""); // recherche texte

  // useEffect pour récupérer les catégories
  useEffect(() => {
    fetch('/api/categorie')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  // useEffect pour récupérer les matériels
  useEffect(() => {
    fetch('/api/materiel')
      .then(res => res.json())
      .then(data => setMateriels(data));
  }, []);

  // useEffect pour récupérer les employés
  useEffect(() => {
    fetch('/api/employe')
      .then(res => res.json())
      .then(data => setEmployes(data));
  }, []);

  // Ferme le menu si clic à l'extérieur
  useEffect(() => {
  function handleClickOutside(event) {
    if (menuRef.current && !menuRef.current.contains(event.target)) {
      setOpen(false);
      setSubMenu(null);
    }
  }
  document.addEventListener("mousedown", handleClickOutside);
  return () => {
    document.removeEventListener("mousedown", handleClickOutside);
  };
}, []);

  // Toggle pour filtre  Etat
   const toggleFilterEtat = (val) => {
  setFilterEtat((prev) => (prev === val ? "" : val));
   };

// Toggle pour filtre Disponibilité
   const toggleFilterDisponibilite = (val) => {
  setFilterDisponibilite((prev) => (prev === val ? "" : val));
   };


 // Filtrage et recherche
 const filteredMateriels = materiels.filter(mat => {
  const matchSearch =
    searchTerm === "" ||
    mat.reference.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mat.designation.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mat.dateAchat.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (mat.categorie?.libele || "").toLowerCase().includes(searchTerm.toLowerCase());

  const matchEtat =
    filterEtat === "" || mat.etat.toLowerCase() === filterEtat.toLowerCase();

  const matchDisponibilite =
    filterDisponibilite === "" || mat.disponibilite.toLowerCase() === filterDisponibilite.toLowerCase();

  return matchSearch && matchEtat && matchDisponibilite;
});

  // Pagination
  const totalPages = Math.ceil(filteredMateriels.length / itemsPerPage);
  const currentMateriels = filteredMateriels.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  
  // Réinitialise la page quand le filtre change
  useEffect(() => {
  setPage(1); 
}, [filterEtat, filterDisponibilite]);

  // Ouvre modal modification
  function openEditModal(materiel) {
    setSelectedMateriel(materiel);
    setIsModalOpen(true);
  }

  // Gestion modification formulaire
  function handleChangeEdit(e) {
    const { name, value } = e.target;
    setSelectedMateriel(prev => ({
      ...prev,
      [name]: name === 'idCategorie' ? parseInt(value) : value
    }));
  }

  // Gestion formulaire ajout
  function handleChange(e) {
    const { name, value } = e.target;
    setMateriel(prev => ({
      ...prev,
      [name]: name === 'idCategorie'|| name === 'idEmploye' ? parseInt(value) : value,
    }));
    if (name === 'disponibilite' && value === 'disponible') {
      setMateriel(prev => ({ ...prev, idEmploye: '' })); 
      setSelectedEmployeId('');
    }
  }
   // Supprimer un matériel
  async function handleDelete(id) {
    if (confirm('Voulez-vous vraiment supprimer ce matériel ?')) {
      const res = await fetch(`/api/materiel/${id}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        alert('Matériel supprimé avec succès !');
        setMateriels(prev => prev.filter(mat => mat.id !== id));
      } else {
        alert('Erreur lors de la suppression.');
      }
    }
  }

  // Soumettre modification
  async function handleSubmitEdit(e) {
    e.preventDefault();
    const res = await fetch(`/api/materiel/${selectedMateriel.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(selectedMateriel),
    });

    if (res.ok) {
      alert('Matériel modifié avec succès !');
      const categorieObj = categories.find(cat => cat.id === selectedMateriel.idCategorie);
      const updatedList = materiels.map(m =>
        m.id === selectedMateriel.id ? { ...selectedMateriel, categorie: categorieObj } : m);
      setMateriels(updatedList);
      setIsModalOpen(false);
    } else {
      alert('Erreur lors de la modification.');
    }
  }

  // Soumettre ajout
  async function handleSubmit(e) {
    e.preventDefault();
    const res = await fetch('/api/materiel', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(materiel),
    });

    if (res.ok) {
      alert('Matériel ajouté avec succès !');
      setShowModal(false);
      const updatedMateriels = await (await fetch('/api/materiel')).json();
      setMateriels(updatedMateriels);
      // Réinitialise le formulaire 
      setMateriel({
        reference: '',
        designation: '',
        etat: 'en bonne état',
        disponibilite: 'disponible',
        idCategorie: '',
        dateAchat: '',
        idEmploye: '',
      });
    } else {
      alert('Erreur lors de l\'ajout.');
    }
  }

    return  (  
        <div className="bg-blue-50 min-h-screen p-6">
        <h1 className="text-3xl font-bold text-blue-900 mb-4">Matériels</h1>
  
        {/* Container blanc pour bouton + table */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          {/* Bouton Ajouter */}
          <div className="flex justify-end mb-4">
            <button
              onClick={() => setShowModal(true)}
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              Ajouter un matériel
            </button>
          </div>
        {/* 🔍 Barre de recherche */}
      <div className="relative w-106">
      <MagnifyingGlassIcon className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
      <input
        type="text"
        placeholder="Rechercher par référence, designation,catg ou date..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full h-8 px-3 pl-9 border border-gray-300 rounded-md shadow-sm text-sm focus:ring-2 focus:ring-blue-200 focus:outline-none"
      />
      </div>
      <div className="flex justify-end mt-2 relative">
      
      {/* Wrapper pour le bouton et le menu */}
      <div className="relative inline-block" ref={menuRef}>
        {/* Bouton Filtrer */}
      <button
        onClick={() => {
          setOpen(!open);
          setSubMenu(null);
        }}
        className="px-4 py-2 bg-teal-200 text-black rounded-md hover:bg-teal-700 flex items-center space-x-2"
      >
         <AdjustmentsHorizontalIcon className="h-5 w-5" />
         <span>Filtrer</span> 
      </button>

      {/* Menu principal */}
      {open && (
        <div className="absolute top-full right-0 mt-1  w-40 bg-white border rounded-md shadow-lg z-10">
          <button
            onClick={() => setSubMenu(prev => prev === "etat" ? null : "etat")}
            className={`flex justify-between items-center w-full text-left px-4 py-2 
               ${subMenu === "etat" ? "bg-gray-200 font-semibold" : ""}`}
          >
            <span>Par État</span>
            {filterEtat !== "" && <CheckIcon className="h-4 w-4 text-green-500" />}
          </button>
          <button
            onClick={() => setSubMenu(prev => prev === "disponibilite" ? null : "disponibilite")}
            className={`flex justify-between items-center w-full text-left px-4 py-2 
              ${subMenu === "disponibilite" ? "bg-gray-200 font-semibold" : ""}`}
          >
            <span>Par Disponibilité</span>
            {filterDisponibilite !== "" && <CheckIcon className="h-4 w-4 text-green-500" />}
          </button>
        </div>
      )}

      {/* Sous-menu État */}
      {subMenu === "etat" && (
        <div className="absolute  top-16 right-full mr-9 w-40 bg-white border rounded-md shadow-lg z-20">
          <button className="flex justify-between items-center w-full text-left px-4 py-2 hover:bg-gray-100"
          onClick={() => toggleFilterEtat("en bonne état")}
          >
            <span>En bonne état</span>
            {filterEtat === "en bonne état" && <CheckIcon className="h-5 w-5 text-green-500" />}
          </button>
            
          <button className="flex justify-between items-center w-full text-left px-4 py-2 hover:bg-gray-100"
          onClick={() => toggleFilterEtat("en panne")}
           >
            <span>En panne</span>
            {filterEtat === "en panne" && <CheckIcon className="h-5 w-5 text-green-500" />}
          </button>
          <button className="flex justify-between items-center w-full text-left px-4 py-2 hover:bg-gray-100"
          onClick={() => toggleFilterEtat("en répartition")}
          >
            <span>En répartition</span>
            {filterEtat === "en répartition" && <CheckIcon className="h-5 w-5 text-green-500" />}
          </button>
        </div>
      )}

      {/* Sous-menu Disponibilité */}
      {subMenu === "disponibilite" && (
        <div className="absolute  top-26 right-full mr-9 w-40 bg-white border rounded-md shadow-lg z-20">
          <button className="flex justify-between items-center w-full text-left px-4 py-2 hover:bg-gray-100"
          onClick={() => toggleFilterDisponibilite("disponible")}
          >
            <span>Disponible</span>
            {filterDisponibilite === "disponible" && <CheckIcon className="h-5 w-5 text-green-500" />}
          </button>
          <button className="flex justify-between items-center w-full text-left px-4 py-2 hover:bg-gray-100"
          onClick={() => toggleFilterDisponibilite("affecté")}
           >
            <span>affecté</span>
            {filterDisponibilite === "affecté" && <CheckIcon className="h-5 w-5 text-green-500" />}
          </button>
        </div>
      )}
    </div>
    </div>

        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Référence</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Désignation</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider" >État</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Disponibilité</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Catégorie</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Date Achat</th>
              <th className="px-6 py-3 text-left text-xs font-bold text-black-900 tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
           {currentMateriels.map(mat => (
            <tr key={mat.id} className="hover:bg-gray-50" >
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">{mat.reference}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">{mat.designation}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">{mat.etat}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">{mat.disponibilite}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">{mat.categorie?.libele}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-700">{mat.dateAchat}</td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-700"> 
                  <button
                  onClick={() => openEditModal(mat)}
                  className="text-blue-600 hover:text-blue-800 p-1 rounded"
                  aria-label="Modifier matériel"
                >
                  <PencilIcon className="h-5 w-5 inline-block" />
                  </button>{' '}
                    |{' '}
                <button
                   onClick={() => handleDelete(mat.id)}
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

         {/* Modal ajouter*/}
        {showModal && (
           <div className="fixed top-0 left-0 w-full z-50">
            <div className="mt-6 flex justify-center">
              <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md flex flex-col max-h-[80vh]">
                <h2 className="text-xl font-semibold mb-4 flex-shrink-0">Nouveau matériel</h2>
                <form onSubmit={handleSubmit} className="overflow-y-auto pr-2 flex-1">
                  <label className="block mb-2 font-medium">Référence</label>
                  <input
                  type="text"
                  name="reference"
                  value={materiel.reference}
                  onChange={handleChange}
                  className="w-full border border-gray-300 rounded p-2 mb-4"
                  required
                 />
                 
                 <label className="block mb-2 font-medium">Désignation</label>
                 <input
                 type="text"
                 name="designation"
                 value={materiel.designation}
                 onChange={handleChange}
                 className="w-full border border-gray-300 rounded p-2 mb-4"
                 required
                 />

                 <label className="block mb-2 font-medium">État</label>
                 <select
                 name="etat"
                 value={materiel.etat}
                 onChange={handleChange}
                 className="w-full border border-gray-300 rounded p-2 mb-4"
                  >
                <option value="en bonne état">en bonne état</option>
                <option value="en panne">en panne</option>
                <option value="en répartition">en répartition</option>
                </select>

                <label className="block mb-2 font-medium">Disponibilité</label>
                <select
                name="disponibilite"
                value={materiel.disponibilite}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2 mb-4"
                > 
               <option value="disponible">disponible</option>
               <option value="affecté">affecté</option>
               </select>

               {materiel.disponibilite === "affecté" && (
                <>
               <label className="block mb-2 font-medium">Employé</label>
               <select
                name="idEmploye"
                value={materiel.idEmploye || ''}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded p-2 mb-4"
               >
               <option value="">-- Choisir un employé --</option>
               {employes.map(emp => (
               <option key={emp.id} value={emp.id}>
               {emp.nom} ({emp.email})
               </option>
               ))}
              </select>
              </>
               )}

               <label className="block mb-2 font-medium">Catégorie</label>
               <select
               name="idCategorie"
               value={materiel.idCategorie}
               onChange={handleChange}
               className="w-full border border-gray-300 rounded p-2 mb-4"
               required
              >
              <option value="">-- Choisir une catégorie --</option>
              {categories.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.libele}
              </option>
            ))}
              </select>
        

              <label className="block mb-2 font-medium">Date d'achat</label>
              <input
              type="date"
              name="dateAchat"
              value={materiel.dateAchat}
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
  {isModalOpen && selectedMateriel && (
    <div className="fixed top-0 left-0 w-full z-50">
      <div className="mt-6 flex justify-center">
        <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md">
          <h2 className="text-xl font-semibold mb-4">Modifier le matériel</h2>
          <form onSubmit={handleSubmitEdit}>
             <label className="block mb-2 font-medium">Référence</label>
              <input
               type="text"
               name="reference"
               value={selectedMateriel.reference ?? ''}
               onChange={handleChangeEdit}
               className="w-full border border-gray-300 rounded p-2 mb-4"
               />

              <label className="block mb-2 font-medium">Désignation</label>
              <input
               type="text"
               name="designation"
               value={selectedMateriel.designation ?? ''}
               onChange={handleChangeEdit}
               className="w-full border border-gray-300 rounded p-2 mb-4"
              />

              <label className="block mb-2 font-medium">Etat</label>
              <select
               name="etat"
               value={selectedMateriel.etat ?? ''}
               onChange={handleChangeEdit}
               className="w-full border border-gray-300 rounded p-2 mb-4"
              >
               <option value="en bonne état">en bonne état</option>
               <option value="en panne">en panne</option>
               <option value="en répartition">en répartition</option>
              </select>


             <label className="block mb-2 font-medium">Catégorie</label>
             <select
             name="idCategorie"
             value={selectedMateriel.idCategorie ?? ''}
             onChange={handleChangeEdit}
             className="w-full border border-gray-300 rounded p-2 mb-4"
             >
             {categories.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.libele}
              </option>
             ))}
            </select>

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