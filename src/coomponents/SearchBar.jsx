import React from "react";

function SearchBar(props) {

  function handleChange(e) {

     props.setSearch(e.target.value)
  }

  return (
    <>
    <div className="card">
      <h2>Search User</h2>

      <input
        type="text"
              placeholder="Search by name"
        value={props.search}


        onChange={handleChange}
      />
    </div>
    </>
  )
}

export default SearchBar;