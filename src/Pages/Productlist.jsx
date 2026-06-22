import React, { useState } from 'react'
import Search from '../Components/Search';
import Filter from '../Components/Filter';
import { useCart } from '../Context/CartContext';
import { Link } from 'react-router-dom';
import ProductCart from '../Components/ProductCart';



const Productlist = () => {
  const {products} = useCart(); 
  const [search, setSearch] = useState("")
  const [filter, setFilter] = useState("All")
  const filterProducts= products.filter((product)=>{
    const matchesSearch  = product.name.toLowerCase().includes(search.toLowerCase())
    ||product.description.toLowerCase().includes(search.toLowerCase());

    const matchesfilter =
    filter === "All" || product.category === filter;

    return matchesSearch && matchesfilter 
  });
  return (
    <div>
      <Search  searchTerm={search}  setSearchTerm={setSearch}/>
      <Filter  filter={filter} setFilter={setFilter} />
      <div className="min-h-screen bg-gray-950 max-w-7xl mx-auto px-6 ">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-white">
              Products
            </h1>
            <p className="text-gray-400 mt-1">
              Total Products: {products.length}
            </p>
          </div>

          <div className="px-4 py-2 bg-gray-900 border border-gray-800 rounded-full">
            <span className="text-sm font-medium text-gray-300">
              {products.length} Items
            </span>
          </div>
        </div>

        {/* Products */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filterProducts.map((product,index) => (
            <ProductCart key={index} product={product}/>
          ))}
        </div>

      </div>
    </div>
  )
}

export default Productlist;