import React from 'react'
import { Search as SearchIcon } from 'lucide-react'

const Search = ({searchTerm, setSearchTerm}) => {
  return (
    <div className="w-full px-4 md:px-8 py-6">
      <div className="relative max-w-7xl mx-auto">

        <SearchIcon
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
        />

        <input
          type="text"
          placeholder="Search products..."
          className="
            w-full
            bg-white/5
            border border-white/10
            rounded-2xl
            py-4
            pl-12
            pr-4
            text-white
            placeholder:text-gray-500
            outline-none
            focus:border-white/20
            focus:bg-white/10
            transition-all duration-300
          "
          value={searchTerm}
          onChange={(e)=>setSearchTerm(e.target.value)}
        />
      </div>
    </div>
  )
}

export default Search