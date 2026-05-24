import DashboardCards from "../../components/DashboardCards"

export default function Dashboard() {

   const recentTasks = [
      { task: "Call Client", assignedTo: "Rahul Kumar", status: "Pending", priority: "High" },
      { task: "Prepare Report", assignedTo: "Aman Singh", status: "Completed", priority: "Medium" },
      { task: "Follow Up Email", assignedTo: "Priya Sharma", status: "In Progress", priority: "Low" },
      { task: "Update CRM Data", assignedTo: "Neha Patel", status: "Pending", priority: "High" },
      { task: "Team Meeting Notes", assignedTo: "Rahul Kumar", status: "Completed", priority: "Medium" },
   ]

   return (
      <>
         <DashboardCards />

         <div className="table-section">

            <div className="table-header">
               <h2>Recent Tasks</h2>
               <button className="view-all-btn">View All</button>
            </div>

            <table>
               <thead>
                  <tr>
                     <th>Task</th>
                     <th>Assigned To</th>
                     <th>Priority</th>
                     <th>Status</th>
                  </tr>
               </thead>
               <tbody>
                  {recentTasks.map((item, i) => (
                     <tr key={i}>
                        <td className="task-name">{item.task}</td>
                        <td>
                           <div className="assignee">
                              <div className="assignee-avatar">
                                 {item.assignedTo.split(" ").map(n => n[0]).join("")}
                              </div>
                              {item.assignedTo}
                           </div>
                        </td>
                        <td>
                           <span className={`priority-badge priority-${item.priority.toLowerCase()}`}>
                              {item.priority}
                           </span>
                        </td>
                        <td>
                           <span className={`status-badge status-${item.status.toLowerCase().replace(" ", "-")}`}>
                              {item.status}
                           </span>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>

         </div>
      </>
   )
}