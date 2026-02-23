import React, { useState } from "react";

function UserForm({ addUser }) {
     const [name, setName] = useState("")
  const [email, setEmail] = useState("")

  const [role, setRole] = useState("User")

  const handleSubmit = (e) => {

          e.preventDefault()

    if (!name || !email) {
           alert("please fill up all fields")
      return;
    }

    const emailPattern = /\S+@\S+\.\S+/
         
        if (!emailPattern.test(email)) {
      alert("Please enter a valid email")
      return;
    }

    const newUser = {
      name,

       email,
      role,
    };

        addUser(newUser)
    setName("")
        setEmail("")
    setRole("User")
  };

  return (
    <>
   
    <div className="card">
      <h2>Add User</h2>

      <form onSubmit={handleSubmit}>
     <div className="input-field">
                <input
         
         type="text"

          placeholder="Full Name"
          value= {name}

          onChange={(e) => setName(e.target.value)}
        />

            <input
          type="email"
          placeholder="Email "
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

              <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="Admin">Admin</option>
             <option value="User">User</option>

        </select>
     </div>

        <button className="btn form-btn" type="submit">Add User</button>
      </form>
    </div>
     </>
  )
}

export default UserForm;