import React, { useState, useEffect } from "react";
import "./App.css"
  import UserForm from './coomponents/UserForm'
import SearchBar from "./coomponents/SearchBar"

  import UserCount from "./coomponents/UserCount"
import UserList from "./coomponents/UserList"


function App() {
  const [users, setUsers] = useState([])

  const [search, setSearch] = useState("")


  useEffect(() => {
    const data = localStorage.getItem("users")

    if (data) {

           setUsers(JSON.parse(data));


    }
  }, []);


  useEffect(() => {

    localStorage.setItem("users", JSON.stringify(users))


  }, [users]);

  function addUser(user) {

         setUsers(users.concat(user))
  }

  function deleteUser(index) {
    alert("are you sure to delete ?")
    const newList = users.filter(function (item, i) {

        return i !== index

    });
    setUsers(newList)
  }

  function handleSearchChange(value) {
    setSearch(value);
  }

  let displayUsers = users;



if (search !== "") {
  displayUsers = users.filter(function (user) {
    return user.name.toLowerCase().includes(search.toLowerCase()) ||
           user.role.toLowerCase().includes(search.toLowerCase());
  });
}

  return (
    <>
  
    <div className="container">


      <h1 className="title-heading">User Management Dashboard</h1>
   <SearchBar search={search} setSearch={handleSearchChange} /> 
         <UserForm addUser={addUser} />
   
            <UserCount users={users} />
      <UserList users={displayUsers} deleteUser={deleteUser} />
    </div>

      </>
  );
}

export default App