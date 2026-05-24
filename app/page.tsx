"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import "../styles/login.css"

export default function LoginPage() {

   const router = useRouter()

   const [email, setEmail] = useState("")
   const [password, setPassword] = useState("")
   const [error, setError] = useState(false)

   const fakeUsers = [
      { email: "director@gmail.com", password: "123456", role: "director" },
      { email: "manager@gmail.com", password: "123456", role: "manager" },
      { email: "teamlead@gmail.com", password: "123456", role: "teamlead" },
      { email: "executive@gmail.com", password: "123456", role: "executive" }
   ]

   const demoUsers = [
      { email: "director@gmail.com", role: "Director", initials: "D", badgeClass: "badge-d" },
      { email: "manager@gmail.com", role: "Manager", initials: "M", badgeClass: "badge-m" },
      { email: "teamlead@gmail.com", role: "Team Lead", initials: "TL", badgeClass: "badge-t" },
      { email: "executive@gmail.com", role: "Executive", initials: "E", badgeClass: "badge-e" }
   ]

   const handleLogin = () => {
      const user = fakeUsers.find(
         (u) => u.email === email && u.password === password
      )
      if (!user) {
         setError(true)
         return
      }
      setError(false)
      localStorage.setItem("user", JSON.stringify(user))
      router.push("/dashboard")
   }

   const handleAutofill = (demoEmail: string) => {
      setEmail(demoEmail)
      setPassword("123456")
      setError(false)
   }

   const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "Enter") handleLogin()
   }

   return (
      <div className="login-page">

         {/* ── Left Panel ── */}
         <div className="left-section">

            <div className="logo">
               <div className="logo-icon">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                     <rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>
                  </svg>
               </div>
               <span className="logo-text">CRM SYSTEM</span>
            </div>

            <div className="hero">
               <h1>Your team,<br /><span>one dashboard.</span></h1>
               <p>Manage employees, tasks, reports and analytics in a single professional workspace.</p>
            </div>

            <div className="stats">
               <div className="stat">
                  <div className="stat-num">4</div>
                  <div className="stat-label">Role Tiers</div>
               </div>
               <div className="stat">
                  <div className="stat-num">360°</div>
                  <div className="stat-label">Visibility</div>
               </div>
               <div className="stat">
                  <div className="stat-num">Live</div>
                  <div className="stat-label">Analytics</div>
               </div>
            </div>

         </div>

         {/* ── Right Panel ── */}
         <div className="right-section">

            <div className="login-box">

               <h2>Sign in</h2>
               <p className="subtitle">Access your workspace</p>

               {error && (
                  <div className="error-msg">
                     <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                     </svg>
                     Invalid email or password.
                  </div>
               )}

               <div className="field">
                  <label htmlFor="email">Email</label>
                  <div className="input-wrap">
                     <svg className="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                     </svg>
                     <input
                        id="email"
                        type="email"
                        placeholder="you@company.com"
                        value={email}
                        onChange={(e) => { setEmail(e.target.value); setError(false) }}
                        onKeyDown={handleKeyDown}
                     />
                  </div>
               </div>

               <div className="field">
                  <label htmlFor="password">Password</label>
                  <div className="input-wrap">
                     <svg className="input-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                     </svg>
                     <input
                        id="password"
                        type="password"
                        placeholder="••••••••"
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); setError(false) }}
                        onKeyDown={handleKeyDown}
                     />
                  </div>
               </div>

               <button className="login-btn" onClick={handleLogin}>
                  Sign in
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                     <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
               </button>

               <div className="divider">
                  <hr />
                  <span>demo accounts</span>
                  <hr />
               </div>

               <div className="demo-users">
                  <p className="demo-title">Click to autofill</p>
                  <div className="demo-grid">
                     {demoUsers.map((u) => (
                        <div
                           key={u.email}
                           className="demo-item"
                           onClick={() => handleAutofill(u.email)}
                        >
                           <div className={`demo-badge ${u.badgeClass}`}>{u.initials}</div>
                           <div className="demo-info">
                              <div className="demo-role">{u.role}</div>
                              <div className="demo-email">{u.email}</div>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

            </div>

         </div>

      </div>
   )
}