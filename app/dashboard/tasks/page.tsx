"use client"

import { useState } from "react"

export default function TasksPage() {

   const [tasks, setTasks] = useState([
      {
         title: "Call Client",
         assignedTo: "Rahul Kumar",
         priority: "High",
         status: "Pending",
      },
      {
         title: "Prepare Report",
         assignedTo: "Aman Singh",
         priority: "Medium",
         status: "Completed",
      },
   ])

   const [showModal, setShowModal] = useState(false)

   const [form, setForm] = useState({
      title: "",
      assignedTo: "",
      priority: "",
      status: "",
   })

   const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
   ) => {

      setForm({
         ...form,
         [e.target.name]: e.target.value,
      })
   }

   const addTask = () => {

      if(
         !form.title ||
         !form.assignedTo ||
         !form.priority ||
         !form.status
      ){
         alert("Fill all fields")
         return
      }

      setTasks([
         ...tasks,
         form
      ])

      setForm({
         title: "",
         assignedTo: "",
         priority: "",
         status: "",
      })

      setShowModal(false)
   }

   return (

      <div className="space-y-6">

         {/* HEADER */}

         <div className="flex items-center justify-between">

            <div>

               <h1 className="text-3xl font-bold text-slate-800">
                  Tasks
               </h1>

               <p className="text-slate-500 mt-1">
                  Manage and assign all company tasks
               </p>

            </div>

            <button
               onClick={() => setShowModal(true)}
               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium shadow"
            >
               + Create Task
            </button>

         </div>

         {/* TABLE */}

         <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">

            <table className="w-full">

               <thead className="bg-slate-50 border-b border-slate-100">

                  <tr>

                     <th className="text-left px-6 py-4">
                        Task
                     </th>

                     <th className="text-left px-6 py-4">
                        Assigned To
                     </th>

                     <th className="text-left px-6 py-4">
                        Priority
                     </th>

                     <th className="text-left px-6 py-4">
                        Status
                     </th>

                  </tr>

               </thead>

               <tbody>

                  {tasks.map((task, i) => (

                     <tr
                        key={i}
                        className="border-b border-slate-100 hover:bg-slate-50"
                     >

                        <td className="px-6 py-5 font-semibold">
                           {task.title}
                        </td>

                        <td className="px-6 py-5">
                           {task.assignedTo}
                        </td>

                        <td className="px-6 py-5">

                           <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              task.priority === "High"
                                 ? "bg-red-100 text-red-700"
                                 : task.priority === "Medium"
                                 ? "bg-yellow-100 text-yellow-700"
                                 : "bg-green-100 text-green-700"
                           }`}>
                              {task.priority}
                           </span>

                        </td>

                        <td className="px-6 py-5">

                           <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              task.status === "Completed"
                                 ? "bg-green-100 text-green-700"
                                 : task.status === "In Progress"
                                 ? "bg-blue-100 text-blue-700"
                                 : "bg-orange-100 text-orange-700"
                           }`}>
                              {task.status}
                           </span>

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
                     Create Task
                  </h2>

                  <div className="space-y-4">

                     <input
                        type="text"
                        name="title"
                        placeholder="Task Title"
                        value={form.title}
                        onChange={handleChange}
                        className="w-full border rounded-xl px-4 py-3"
                     />

                     <input
                        type="text"
                        name="assignedTo"
                        placeholder="Assigned To"
                        value={form.assignedTo}
                        onChange={handleChange}
                        className="w-full border rounded-xl px-4 py-3"
                     />

                     <select
                        name="priority"
                        value={form.priority}
                        onChange={handleChange}
                        className="w-full border rounded-xl px-4 py-3"
                     >
                        <option value="">Select Priority</option>
                        <option>High</option>
                        <option>Medium</option>
                        <option>Low</option>
                     </select>

                     <select
                        name="status"
                        value={form.status}
                        onChange={handleChange}
                        className="w-full border rounded-xl px-4 py-3"
                     >
                        <option value="">Select Status</option>
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                     </select>

                  </div>

                  <div className="flex justify-end gap-3 mt-6">

                     <button
                        onClick={() => setShowModal(false)}
                        className="px-5 py-3 border rounded-xl"
                     >
                        Cancel
                     </button>

                     <button
                        onClick={addTask}
                        className="bg-blue-600 text-white px-5 py-3 rounded-xl"
                     >
                        Create
                     </button>

                  </div>

               </div>

            </div>

         )}

      </div>
   )
}