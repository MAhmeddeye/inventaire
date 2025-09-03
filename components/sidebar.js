"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeIcon, ComputerDesktopIcon, DeviceTabletIcon, UserIcon, TagIcon } from "@heroicons/react/24/outline";

export default function Sidebar({ open }) {
  const pathname = usePathname();
  return (
    <aside
      className={`bg-white shadow-md border-r border-gray-200 transition-all duration-300 ease-in-out
        ${open ? "w-60" : "w-0"} overflow-hidden
        fixed top-14 bottom-0 left-0 z-40 h-[calc(100vh-56px)]`}
    >
      <nav className="flex flex-col p-4 space-y-4 text-gray-900 mt-2">
        <Link href="/" className={`flex items-center hover:bg-teal-50 hover:text-blue-500 px-3 py-2 rounded-md ${pathname === "/" ? "bg-teal-50 text-blue-600 font-semibold" : ""}`} >
        <HomeIcon className="h-5 w-5 mr-2" />
          Affectations
        </Link>
        <Link href="/materiel" className={`flex items-center hover:bg-teal-50 hover:text-blue-500 px-3 py-2 rounded-md ${pathname === "/materiel" ? "bg-teal-50 text-blue-600 font-semibold" : ""}`}>
        <ComputerDesktopIcon className="h-5 w-5 mr-2" />
          Matériels
        </Link>
        <Link href="/employe" className={`flex items-center hover:bg-teal-50 hover:text-blue-500 px-3 py-2 rounded-md ${pathname === "/employe" ? "bg-teal-50 text-blue-600 font-semibold" : ""}`}>
        <UserIcon className="h-5 w-5 mr-2" />
          Employés
        </Link>
        <Link href="/categorie" className={`flex items-center hover:bg-teal-50 hover:text-blue-500 px-3 py-2 rounded-md ${pathname === "/categorie" ? "bg-teal-50 text-blue-600 font-semibold" : ""}`}>
        <TagIcon className="h-5 w-5 mr-2" />       
         Catégories
        </Link>
      </nav>
    </aside>
  );
}
