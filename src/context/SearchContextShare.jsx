import React from 'react'
import { useState } from 'react'
import { createContext } from 'react'
//create  a context for search

export   const SearchContext=createContext("")

function SearchContextShare({children}) {
  
const [searchKey,setSearchKey]=useState("")
    
return (
    <SearchContext.Provider value={{searchKey,setSearchKey}}>
      
      {
        children
      }
    </SearchContext.Provider>
  )
}

export default SearchContextShare

