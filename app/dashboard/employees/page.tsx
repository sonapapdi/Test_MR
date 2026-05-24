"use client"

import { useState } from "react"

export default function EmployeesPage() {

   const [employees, setEmployees] = useState([
      {
         name: "Rahul Kumar",
         department: "Sales",
         tasks: 14,
         performance: "92%",
      },
      {
         name: "Aman Singh",
         department: "Marketing",
         tasks: 10,
         performance: "84%",
      },
   ])

   const [showModal, setShowModal] = useState(false)

   const [form, setForm] = useState({
      name: "",
      department: "",
      tasks: "",
      performance: "",
   })

   const handleChange = (
      e: React.ChangeEvent<HTMLInputElement>
   ) => {

      setForm({
         ...form,
         [e.target.name]: e.target.value,
      })
   }

   const addEmployee = () => {

      if(
         !form.name ||
         !form.department ||
         !form.tasks ||
         !form.performance
      ){
         alert("Fill all fields")
         return
      }

      setEmployees([
         ...employees,
         {
            name: form.name,
            department: form.department,
            tasks: Number(form.tasks),
            performance: form.performance + "%",
         },
      ])

      setForm({
         name: "",
         department: "",
         tasks: "",
         performance: "",
      })

      setShowModal(false)
   }

   return (

      <div className="space-y-6">

         {/* HEADER */}

         <div className="flex items-center justify-between">

            <div>

               <h1 className="text-3xl font-bold text-slate-800">
                  Employees
               </h1>

               <p className="text-slate-500 mt-1">
                  Track employee productivity and performance
               </p>

            </div>

            <button
               onClick={() => setShowModal(true)}
               className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-medium shadow"
            >
               + Add Employee
            </button>

         </div>

         {/* EMPLOYEE GRID */}

         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

            {employees.map((emp, i) => (

               <div
                  key={i}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition"
               >

                  <div className="flex items-center gap-4 mb-5">

                     <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xl">
                        {emp.name
                           .split(" ")
                           .map((n) => n[0])
                           .join("")}
                     </div>

                     <div>

                        <h2 className="font-bold text-lg text-slate-800">
                           {emp.name}
                        </h2>

                        <p className="text-slate-500 text-sm">
                           {emp.department}
                        </p>

                     </div>

                  </div>

                  <div className="space-y-4">

                     <div>

                        <div className="flex justify-between text-sm mb-2">

                           <span className="text-slate-500">
                              Tasks Completed
                           </span>

                           <span className="font-semibold text-slate-700">
                              {emp.tasks}
                           </span>

                        </div>

                        <div className="w-full bg-slate-100 h-2 rounded-full">

                           <div
                              className="bg-blue-600 h-2 rounded-full"
                              style={{
                                 width: `${emp.tasks * 5}%`,
                              }}
                           />

                        </div>

                     </div>

                     <div className="flex items-center justify-between">

                        <span className="text-slate-500">
                           Performance
                        </span>

                        <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                           {emp.performance}
                        </span>

                     </div>

                  </div>

               </div>

            ))}

         </div>

         {/* MODAL */}

         {showModal && (

            <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

               <div className="bg-white w-[450px] rounded-2xl p-8">

                  <h2 className="text-2xl font-bold mb-6">
                     Add Employee
                  </h2>

                  <div className="space-y-4">

                     <input
                        type="text"
                        name="name"
                        placeholder="Employee Name"
                        value={form.name}
                        onChange={handleChange}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                     />

                     <input
                        type="text"
                        name="department"
                        placeholder="Department"
                        value={form.department}
                        onChange={handleChange}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                     />

                     <input
                        type="number"
                        name="tasks"
                        placeholder="Tasks Completed"
                        value={form.tasks}
                        onChange={handleChange}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                     />

                     <input
                        type="number"
                        name="performance"
                        placeholder="Performance %"
                        value={form.performance}
                        onChange={handleChange}
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                     />

                  </div>

                  <div className="flex justify-end gap-3 mt-6">

                     <button
                        onClick={() => setShowModal(false)}
                        className="px-5 py-3 rounded-xl border border-slate-200"
                     >
                        Cancel
                     </button>

                     <button
                        onClick={addEmployee}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
                     >
                        Add Employee
                     </button>

                  </div>

               </div>

            </div>

         )}

      </div>
   )
}