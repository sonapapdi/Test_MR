"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { permissions, type Role } from "../lib/permissions"

const navItems = [
   {
      href: "/dashboard",
      label: "Dashboard",
      show: (_role: Role) => true,
      icon: (
         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
            <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
         </svg>
      ),
   },
   {
      href: "/dashboard/users",
      label: "Users",
      show: (role: Role) => permissions[role]?.users,
      icon: (
         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
            <circle cx="9" cy="7" r="4"/>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>
         </svg>
      ),
   },
   {
      href: "/dashboard/employees",
      label: "Employees",
      show: (role: Role) => permissions[role]?.employees,
      icon: (
         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
         </svg>
      ),
   },
   {
      href: "/dashboard/tasks",
      label: "Tasks",
      show: (_role: Role) => true,
      icon: (
         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 11l3 3L22 4"/>
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
         </svg>
      ),
   },
   {
      href: "/dashboard/reports",
      label: "Reports",
      show: (role: Role) => permissions[role]?.reports,
      icon: (
         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
            <polyline points="14,2 14,8 20,8"/>
            <line x1="16" y1="13" x2="8" y2="13"/>
            <line x1="16" y1="17" x2="8" y2="17"/>
         </svg>
      ),
   },
   {
      href: "/dashboard/analytics",
      label: "Analytics",
      show: (role: Role) => permissions[role]?.analytics,
      icon: (
         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="20" x2="18" y2="10"/>
            <line x1="12" y1="20" x2="12" y2="4"/>
            <line x1="6" y1="20" x2="6" y2="14"/>
         </svg>
      ),
   },
]

const roleBadgeClass: Record<string, string> = {
   director:  "role-director",
   manager:   "role-manager",
   teamlead:  "role-teamlead",
   executive: "role-executive",
}

export default function Sidebar() {

   const pathname = usePathname()
   const router   = useRouter()
   const [user, setUser] = useState<{ role?: string; email?: string }>({})

   useEffect(() => {
      const stored = localStorage.getItem("user")
      if (stored) setUser(JSON.parse(stored))
   }, [])

   const handleLogout = () => {
      localStorage.removeItem("user")
      router.push("/")
   }

   const visibleItems = navItems.filter(
      item => !user.role || item.show(user.role as Role)
   )

   return (
      <div className="sidebar">

         <div className="sidebar-logo">
            <div className="sidebar-logo-icon">
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
               </svg>
            </div>
            <span className="sidebar-logo-text">CRM</span>
         </div>

         {user.role && (
            <div className="sidebar-user">
               <div className="sidebar-user-avatar">
                  {user.email ? user.email[0].toUpperCase() : "U"}
               </div>
               <div className="sidebar-user-info">
                  <div className="sidebar-user-email">{user.email}</div>
                  <span className={`sidebar-role-badge ${roleBadgeClass[user.role] || ""}`}>
                     {user.role.charAt(0).toUpperCase() + user.role.slice(1)}
                  </span>
               </div>
            </div>
         )}

         <div className="sidebar-divider" />

         <nav className="sidebar-nav">
            <p className="sidebar-nav-label">Navigation</p>
            {visibleItems.map((item) => (
               <Link
                  key={item.href}
                  href={item.href}
                  className={`sidebar-link ${pathname === item.href ? "active" : ""}`}
               >
                  <span className="sidebar-link-icon">{item.icon}</span>
                  {item.label}
               </Link>
            ))}
         </nav>

         <div className="sidebar-footer">
            <button className="sidebar-logout" onClick={handleLogout}>
               <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                  <polyline points="16 17 21 12 16 7"/>
                  <line x1="21" y1="12" x2="9" y2="12"/>
               </svg>
               Logout
            </button>
         </div>

      </div>
   )
}