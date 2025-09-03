"use client";

import { useState } from "react";
import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";
import "./globals.css";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";



export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <html lang="en">
      <body
        className={`${GeistSans.variable} ${GeistMono.variable} antialiased bg-gray-100`}
      >
        {/* Navbar en haut */}
        <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        <div className="flex">
          {/* Sidebar */}
          <Sidebar open={sidebarOpen} />

          {/* Contenu principal */}
          <main
            className={`flex-1 transition-all duration-300 ease-in-out pt-14 p-6 ${
              sidebarOpen ? "ml-60" : "ml-0"
            } text-black`}
            style={{ minHeight: "calc(100vh - 56px)" }}
          >
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
