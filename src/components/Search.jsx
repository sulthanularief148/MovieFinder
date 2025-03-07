import React from 'react'




const Search = ({ search, setSearch }) => {

    return (
        <div className="search">
            <div className=''>
                <img src="search.svg" alt="Search" />
                <input type="text" placeholder='Search Through the thousands of movies' value={search} onChange={(event) => setSearch(event.target.value)} name="" id="" />
            </div>
        </div>
    )
}

export default Search