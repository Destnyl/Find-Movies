import React from 'react'

const search = ({searchTerm, setSearchTerm}) => {

  return (
    <div className='search'>
     <div>
        <img src="search.png" alt="search" />

        <input
            type="text"
            placeholder='Search through thousands of movies' 
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
        />
     </div>
    </div>
  )
}

export default search