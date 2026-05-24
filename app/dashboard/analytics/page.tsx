export default function AnalyticsPage() {

   const analytics = [
      {
         title: "Revenue",
         value: "₹12.5L",
         growth: "+18%",
      },
      {
         title: "Task Completion",
         value: "82%",
         growth: "+6%",
      },
      {
         title: "Employees",
         value: "124",
         growth: "+12",
      },
      {
         title: "Active Projects",
         value: "18",
         growth: "+3",
      },
   ]

   return (

      <div className="space-y-6">

         <div>

            <h1 className="text-3xl font-bold text-slate-800">
               Analytics
            </h1>

            <p className="text-slate-500 mt-1">
               Company insights and growth metrics
            </p>

         </div>

         {/* CARDS */}

         <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            {analytics.map((item, i) => (

               <div
                  key={i}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100"
               >

                  <p className="text-slate-500 mb-2">
                     {item.title}
                  </p>

                  <h2 className="text-4xl font-bold text-slate-800 mb-3">
                     {item.value}
                  </h2>

                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                     {item.growth}
                  </span>

               </div>

            ))}

         </div>

         {/* PERFORMANCE */}

         <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">

            <h2 className="text-2xl font-bold text-slate-800 mb-6">
               Team Performance
            </h2>

            <div className="space-y-6">

               <div>

                  <div className="flex justify-between mb-2">

                     <span>Sales Team</span>
                     <span>90%</span>

                  </div>

                  <div className="w-full bg-slate-100 h-3 rounded-full">

                     <div className="bg-blue-600 h-3 rounded-full w-[90%]" />

                  </div>

               </div>

               <div>

                  <div className="flex justify-between mb-2">

                     <span>Support Team</span>
                     <span>78%</span>

                  </div>

                  <div className="w-full bg-slate-100 h-3 rounded-full">

                     <div className="bg-green-600 h-3 rounded-full w-[78%]" />

                  </div>

               </div>

               <div>

                  <div className="flex justify-between mb-2">

                     <span>Marketing Team</span>
                     <span>65%</span>

                  </div>

                  <div className="w-full bg-slate-100 h-3 rounded-full">

                     <div className="bg-purple-600 h-3 rounded-full w-[65%]" />

                  </div>

               </div>

            </div>

         </div>

      </div>
   )
}