"use client";

import { useEffect, useState, useRef } from "react";
import { BellIcon, Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";

export default function Navbar({ onToggleSidebar }) {
  const [alerts, setAlerts] = useState([]);
  const [openDropdown, setOpenDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Charger notifications depuis l’API
  useEffect(() => {
    async function fetchAlerts() {
      const res = await fetch("/api/alertes");
      const data = await res.json();
      setAlerts(data);
    }
    fetchAlerts();
    
    //on crée un intervalle pour vérifier toutes les 5 secondes
    const interval = setInterval(fetchAlerts, 5000);
    return () => clearInterval(interval);
  }, []);

  // Fermer le menu si clic en dehors
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpenDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownRef]);

  // Supprimer une notification
  const removeAlert = async (id) => {
    await fetch(`/api/alertes/${id}`, { method: "DELETE" });
    setAlerts(alerts.filter((alert) => alert.id !== id));
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-14 bg-white shadow flex items-center justify-between px-4 z-50">
      <button
        onClick={onToggleSidebar}
        aria-label="Toggle sidebar"
        className="p-2 text-gray-600 hover:text-teal-600"
      >
        <Bars3Icon className="w-6 h-6" />
      </button>

      <div className="flex items-center space-x-4 relative" ref={dropdownRef}>
        <button
          aria-label="Notifications"
          className="relative p-2 text-gray-600 hover:text-teal-600"
          onClick={() => setOpenDropdown(!openDropdown)}
        >
          <BellIcon className="w-6 h-6" />
          {alerts.length > 0 && (
            <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-red-600 rounded-full">{alerts.length}</span>
          )}
        </button>

        {openDropdown && alerts.length > 0 && (
          <div className="absolute top-6 right-12 w-80 max-h-60 bg-white text-black border shadow-lg rounded-md overflow-auto z-50">
            <div className="p-2 font-semibold border-b">Notifications</div>
            {alerts.map((notif) => (
              <div
                key={notif.id}
                className="p-2 hover:bg-gray-100 flex cursor-pointer text-sm"
              >
                <span>{notif.message}</span>
                <button
                  onClick={() => removeAlert(notif.id)}
                  className="text-red-600 hover:text-red-800 ml-2"
                  aria-label="Supprimer notification"
                >
                  <XMarkIcon className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="w-8 h-8 rounded-full bg-blue-300 text-white flex items-center justify-center font-bold select-none">
          AM
        </div>
      </div>
    </header>
  );
}
