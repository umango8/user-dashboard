import React from "react";

function UserCount(props) {

  const totalUsers = props.users.length;

  const adminUsers = props.users.filter((user)=> {
    return user.role === "Admin";
  }).length;

  const normalUsers = props.users.filter((user)=> {
    return user.role === "User";
  }).length;

  return (
    <div className="card user-count">
          <h2>User Statistics</h2>

      <div className="stats-row">
      <div className="stat-box red-box">
                 <h3>{totalUsers}</h3>
          <p>Total Users</p>
        </div>

        <div className="stat-box blue-box">


               <h3>{adminUsers}</h3>
          <p>Admin Users</p>



        </div>

               <div className="stat-box purple-box">
          <h3>{normalUsers}</h3>

          <p>Normal Users</p>
           </div>
      </div>
    </div>
  );
}

export default UserCount;