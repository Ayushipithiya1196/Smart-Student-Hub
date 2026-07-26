import React from "react";
import "../styles/StudentTable.css";

const students = [

{
id:1,
name:"Ayushi Pithiya",
department:"Computer Engineering",
semester:7
},

{
id:2,
name:"Rahul Patel",
department:"Information Technology",
semester:5
},

{
id:3,
name:"Priya Shah",
department:"Computer Engineering",
semester:6
},

{
id:4,
name:"Jay Mehta",
department:"AI & DS",
semester:7
}

];

function StudentTable(){

return(

<div className="student-table">

<table>

<thead>

<tr>

<th>Name</th>

<th>Department</th>

<th>Semester</th>

<th>Action</th>

</tr>

</thead>

<tbody>

{students.map(student=>(

<tr key={student.id}>

<td>{student.name}</td>

<td>{student.department}</td>

<td>{student.semester}</td>

<td>

<button className="view-btn">

View Profile

</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

);

}

export default StudentTable;