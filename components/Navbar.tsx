"use client"

import { useEffect, useState } from "react"

export default function Navbar() {

   const [user, setUser] = useState<{ role?: string; email?: string }>({})
   const [search, setSearch] = useState("")

   useEffect(() => {
      const stored = localStorage.getItem("user")
      if (stored) setUser(JSON.parse(stored))
   }, [])

   const initials = user.email
      ? user.email.split("@")[0].slice(0, 2).toUpperCase()
      : "U"

   const greeting = () => {
      const h = new Date().getHours()
      if (h < 12) return "Good morning"
      if (h < 17) return "Good afternoon"
      return "Good evening"
   }

   return (
      <div className="navbar">

         <div className="navbar-left">
            <h2 className="navbar-greeting">{greeting()}</h2>
            <p className="navbar-sub">Here's what's happening today.</p>
         </div>

         <div className="navbar-right">

            <div className="search-wrap">
               <svg className="search-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="8"/>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"/>
               </svg>
               <input
                  type="text"
                  placeholder="Search tasks, employees..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
               />
            </div>

            <button className="navbar-notif" aria-label="Notifications">
               <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
               </svg>
               <span className="notif-dot" />
            </button>

            <div className="navbar-profile">
               <div className="profile-avatar">{initials}</div>
               <div className="profile-info">
                  <div className="profile-name">
                     {user.email ? user.email.split("@")[0].replace(/\./g, " ").replace(/\b\w/g, c => c.toUpperCase()) : "User"}
                  </div>
                  <div className="profile-role">
                     {user.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : ""}
                  </div>
               </div>
            </div>

         </div>

      </div>
   )
}