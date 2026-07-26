import React from "react";
import "../styles/UserRoleTable.css";

import { FiEdit } from "react-icons/fi";

const users = [

  {
    id:1,
    name:"Ayushi Pithiya",
    email:"ayushi@gmail.com",
    role:"Student",
    status:"Active"
  },

  {
    id:2,
    name:"Dr. Mehta",
    email:"mehta@gmail.com",
    role:"Faculty",
    status:"Active"
  },

  {
    id:3,
    name:"Admin",
    email:"admin@gmail.com",
    role:"Admin",
    status:"Active"
  },

  {
    id:4,
    name:"Rahul Patel",
    email:"rahul@gmail.com",
    role:"Student",
    status:"Inactive"
  }

];

function UserRoleTable(){

  return(

    <div className="management-table">

      <table>

        <thead>

          <tr>

            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Status</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {users.map((user)=>(

            <tr key={user.id}>

              <td>{user.name}</td>

              <td>{user.email}</td>

              <td>{user.role}</td>

              <td>

                <span className={`status ${user.status.toLowerCase()}`}>
                  {user.status}
                </span>

              </td>

              <td>

                <button className="edit-btn">

                  <FiEdit />

                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}

export default UserRoleTable;