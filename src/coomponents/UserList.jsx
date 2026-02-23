import React from "react";

function UserList({ users, deleteUser }) {
  return (
    <>
    <div className="card">
      <h2>User List</h2>

      {users.length === 0 ? (
        <p>No user available</p>
      ) : (
        <table>
            <thead>
            <tr>
        <th>Name</th>
              <th>Email</th>
              <th>Role</th>
        <th>Action</th>
            </tr>
              </thead>

          <tbody>
           
            {users.map((user, index) => (

              <tr key={index}>

                <td>{user.name}</td>

                    <td>{user.email}</td>
                <td>{user.role}</td>
                     <td>
                  <button
                       className="delete-btn btn"
                    onClick={() => deleteUser(index)}
                  >
                    Delete
      </button>
                </td>
 </tr>
            ))}
             </tbody>
</table>
      )}
    </div>
    </>
  )
}

export default UserList;