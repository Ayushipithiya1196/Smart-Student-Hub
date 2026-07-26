import React from "react";
import "../styles/ActivityApprovalTable.css";

const activities = [

{
id:1,
student:"Ayushi Pithiya",
activity:"React Workshop",
date:"12 Jul 2026",
status:"Pending"
},

{
id:2,
student:"Rahul Patel",
activity:"Hackathon",
date:"15 Jul 2026",
status:"Pending"
},

{
id:3,
student:"Priya Shah",
activity:"Technical Seminar",
date:"18 Jul 2026",
status:"Pending"
}

];

function ActivityApprovalTable(){

return(

<div className="approval-table">

<table>

<thead>

<tr>

<th>Student</th>
<th>Activity</th>
<th>Date</th>
<th>Status</th>
<th>Action</th>

</tr>

</thead>

<tbody>

{activities.map((activity)=>(

<tr key={activity.id}>

<td>{activity.student}</td>

<td>{activity.activity}</td>

<td>{activity.date}</td>

<td>
<span className="pending">
{activity.status}
</span>
</td>

<td>

<button className="approve-btn">

Approve

</button>

<button className="reject-btn">

Reject

</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

);

}

export default ActivityApprovalTable;