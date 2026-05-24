"use client"

import Sidebar from "../../components/Sidebar"
import Navbar from "../../components/Navbar"
import "../../styles/dashboard.css"

export default function DashboardLayout({
   children,
}: {
   children: React.ReactNode
}) {
   return (
      <div className="dashboard-layout">

         <Sidebar />

         <div className="dashboard-main">

            <Navbar />

            {children}

         </div>

      </div>
   )
}