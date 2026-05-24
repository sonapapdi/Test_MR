export default function ReportsPage() {

   const reports = [
      {
         title: "Monthly Sales Report",
         date: "12 May 2026",
         status: "Generated",
      },
      {
         title: "Employee Performance",
         date: "10 May 2026",
         status: "Pending",
      },
   ]

   return (

      <div className="space-y-6">

         <div>

            <h1 className="text-3xl font-bold text-slate-800">
               Reports
            </h1>

            <p className="text-slate-500 mt-1">
               Download and manage company reports
            </p>

         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {reports.map((report, i) => (

               <div
                  key={i}
                  className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm"
               >

                  <h2 className="text-xl font-bold text-slate-800 mb-3">
                     {report.title}
                  </h2>

                  <p className="text-slate-500 mb-5">
                     Generated On: {report.date}
                  </p>

                  <div className="flex items-center justify-between">

                     <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                        report.status === "Generated"
                           ? "bg-green-100 text-green-700"
                           : "bg-orange-100 text-orange-700"
                     }`}>
                        {report.status}
                     </span>

                     <button className="bg-blue-600 text-white px-4 py-2 rounded-xl">
                        Download
                     </button>

                  </div>

               </div>

            ))}

         </div>

      </div>
   )
}