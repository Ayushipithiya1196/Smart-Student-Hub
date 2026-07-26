import React from "react";
import "../styles/CertificateVerificationTable.css";

const certificates = [

{
id:1,
student:"Ayushi Pithiya",
certificate:"React Workshop",
organization:"Coursera",
date:"12 Jul 2026"
},

{
id:2,
student:"Rahul Patel",
certificate:"AI Bootcamp",
organization:"Microsoft",
date:"18 Jul 2026"
},

{
id:3,
student:"Priya Shah",
certificate:"Python Programming",
organization:"Udemy",
date:"20 Jul 2026"
}

];

function CertificateVerificationTable(){

return(

<div className="verification-table">

<table>

<thead>

<tr>

<th>Student</th>
<th>Certificate</th>
<th>Organization</th>
<th>Date</th>
<th>Action</th>

</tr>

</thead>

<tbody>

{certificates.map((certificate)=>(

<tr key={certificate.id}>

<td>{certificate.student}</td>

<td>{certificate.certificate}</td>

<td>{certificate.organization}</td>

<td>{certificate.date}</td>

<td>

<button className="preview-btn">

Preview

</button>

<button className="verify-btn">

Verify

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

export default CertificateVerificationTable;