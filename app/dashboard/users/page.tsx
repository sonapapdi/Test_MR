"use client"

import { useMemo, useState } from "react"

export default function UsersPage() {

   const [users, setUsers] = useState([
      {
         id: 1,
         name: "Rahul Sharma",
         email: "rahul@gmail.com",
         role: "Manager",
         status: "Active",
      },
      {
         id: 2,
         name: "Aman Verma",
         email: "aman@gmail.com",
         role: "Team Lead",
         status: "Inactive",
      },
      {
         id: 3,
         name: "Priya Singh",
         email: "priya@gmail.com",
         role: "Executive",
         status: "Active",
      },
   ])

   const [showModal, setShowModal] = useState(false)

   const [editingId, setEditingId] = useState<number | null>(null)

   const [search, setSearch] = useState("")

   const [roleFilter, setRoleFilter] = useState("All Roles")

   const [form, setForm] = useState({
      name: "",
      email: "",
      role: "",
      status: "",
   })

   const handleChange = (
      e: React.ChangeEvent<
         HTMLInputElement | HTMLSelectElement
      >
   ) => {

      setForm({
         ...form,
         [e.target.name]: e.target.value,
      })
   }

   const resetForm = () => {

      setForm({
         name: "",
         email: "",
         role: "",
         status: "",
      })

      setEditingId(null)
   }

   const handleAddOrUpdate = () => {

      if(
         !form.name ||
         !form.email ||
         !form.role ||
         !form.status
      ){
         alert("Please fill all fields")
         return
      }

      // EDIT

      if(editingId){

         const updatedUsers = users.map((user) =>
            user.id === editingId
               ? {
                    ...user,
                    ...form,
                 }
               : user
         )

         setUsers(updatedUsers)

      } else {

         // ADD

         const newUser = {
            id: Date.now(),
            ...form,
         }

         setUsers([...users, newUser])
      }

      resetForm()

      setShowModal(false)
   }

   const handleEdit = (user: any) => {

      setEditingId(user.id)

      setForm({
         name: user.name,
         email: user.email,
         role: user.role,
         status: user.status,
      })

      setShowModal(true)
   }

   const handleDelete = (id: number) => {

      const confirmDelete = confirm(
         "Delete this user?"
      )

      if(!confirmDelete) return

      const filtered = users.filter(
         (user) => user.id !== id
      )

      setUsers(filtered)
   }

   const filteredUsers = useMemo(() => {

      return users.filter((user) => {

         const matchesSearch =
            user.name
               .toLowerCase()
               .includes(search.toLowerCase()) ||
            user.email
               .toLowerCase()
               .includes(search.toLowerCase())

         const matchesRole =
            roleFilter === "All Roles"
               ? true
               : user.role === roleFilter

         return matchesSearch && matchesRole
      })

   }, [users, search, roleFilter])

   return (

      <div className="space-y-6">

         {/* TOP HEADER */}

         <div className="flex items-center justify-between">

            <div>

               <h1 className="text-3xl font-bold text-slate-800">
                  Users
               </h1>

               <p className="text-slate-500 mt-1">
                  Manage all CRM users and permissions
               </p>

            </div>

            <button
               onClick={() => {
                  resetForm()
                  setShowModal(true)
               }}
               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium shadow"
            >
               + Add User
            </button>

         </div>

         {/* FILTER BAR */}

         <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex flex-col lg:flex-row gap-4 justify-between">

            <div className="flex gap-3 flex-1">

               <input
                  type="text"
                  placeholder="Search users..."
                  value={search}
                  onChange={(e) =>
                     setSearch(e.target.value)
                  }
                  className="border border-slate-200 rounded-xl px-4 py-3 w-full outline-none focus:ring-2 focus:ring-blue-500"
               />

               <select
                  value={roleFilter}
                  onChange={(e) =>
                     setRoleFilter(e.target.value)
                  }
                  className="border border-slate-200 rounded-xl px-4 py-3 outline-none"
               >
                  <option>All Roles</option>
                  <option>Director</option>
                  <option>Manager</option>
                  <option>Team Lead</option>
                  <option>Executive</option>
               </select>

            </div>

         </div>

         {/* USERS TABLE */}

         <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">

            <table className="w-full">

               <thead className="bg-slate-50 border-b border-slate-100">

                  <tr>

                     <th className="text-left px-6 py-4">
                        User
                     </th>

                     <th className="text-left px-6 py-4">
                        Role
                     </th>

                     <th className="text-left px-6 py-4">
                        Status
                     </th>

                     <th className="text-left px-6 py-4">
                        Actions
                     </th>

                  </tr>

               </thead>

               <tbody>

                  {filteredUsers.map((user) => (

                     <tr
                        key={user.id}
                        className="border-b border-slate-100 hover:bg-slate-50 transition"
                     >

                        <td className="px-6 py-5">

                           <div className="flex items-center gap-4">

                              <div className="w-11 h-11 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                                 {user.name[0]}
                              </div>

                              <div>

                                 <h3 className="font-semibold text-slate-800">
                                    {user.name}
                                 </h3>

                                 <p className="text-sm text-slate-500">
                                    {user.email}
                                 </p>

                              </div>

                           </div>

                        </td>

                        <td className="px-6 py-5">

                           <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                              {user.role}
                           </span>

                        </td>

                        <td className="px-6 py-5">

                           <span
                              className={`px-3 py-1 rounded-full text-sm font-medium ${
                                 user.status === "Active"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                              }`}
                           >
                              {user.status}
                           </span>

                        </td>

                        <td className="px-6 py-5">

                           <div className="flex gap-4">

                              <button
                                 onClick={() =>
                                    handleEdit(user)
                                 }
                                 className="text-blue-600 hover:text-blue-800 font-medium"
                              >
                                 Edit
                              </button>

                              <button
                                 onClick={() =>
                                    handleDelete(user.id)
                                 }
                                 className="text-red-600 hover:text-red-800 font-medium"
                              >
                                 Delete
                              </button>

                           </div>

                        </td>

                     </tr>

                  ))}

               </tbody>

            </table>

         </div>

         {/* MODAL */}

         {showModal && (

            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

               <div className="bg-white w-[450px] rounded-2xl p-8">

                  <h2 className="text-2xl font-bold mb-6">

                     {editingId
                        ? "Edit User"
                        : "Add User"}

                  </h2>

                  <div className="space-y-4">

                     <input
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full border rounded-xl px-4 py-3"
                     />

                     <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        className="w-full border rounded-xl px-4 py-3"
                     />

                     <select
                        name="role"
                        value={form.role}
                        onChange={handleChange}
                        className="w-full border rounded-xl px-4 py-3"
                     >
                        <option value="">
                           Select Role
                        </option>

                        <option>
                           Director
                        </option>

                        <option>
                           Manager
                        </option>

                        <option>
                           Team Lead
                        </option>

                        <option>
                           Executive
                        </option>

                     </select>

                     <select
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                        className="w-full border rounded-xl px-4 py-3"
                     >
                        <option value="">
                           Select Status
                        </option>

                        <option>
                           Active
                        </option>

                        <option>
                           Inactive
                        </option>

                     </select>

                  </div>

                  <div className="flex justify-end gap-3 mt-6">

                     <button
                        onClick={() => {
                           setShowModal(false)
                           resetForm()
                        }}
                        className="px-5 py-3 border rounded-xl"
                     >
                        Cancel
                     </button>

                     <button
                        onClick={handleAddOrUpdate}
                        className="bg-blue-600 text-white px-5 py-3 rounded-xl"
                     >

                        {editingId
                           ? "Update User"
                           : "Add User"}

                     </button>

                  </div>

               </div>

            </div>

         )}

      </div>
   )
}