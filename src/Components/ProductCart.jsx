import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../Context/CartContext'

const ProductCart = ({product}) => {
  const {addToCart} = useCart()
  return (
                <div
  key={product.id}
  className="group bg-gray-900/70 backdrop-blur-md border border-gray-800 rounded-3xl overflow-hidden hover:border-gray-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-black/40 transition-all duration-300 flex flex-col"
>
  <Link to={`/product/${product.id}`}>
    <div className="overflow-hidden bg-white">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-60 object-contain group-hover:scale-105 transition duration-500"
      />
    </div>
  </Link>

  <div className="p-5 flex flex-col flex-1">
    {/* Category */}
    <div className="flex justify-end mb-3">
      <span className="px-3 py-1 text-xs rounded-full bg-gray-800 text-gray-300 border border-gray-700">
        {product.category}
      </span>
    </div>

    {/* Title */}
    <h2 className="text-xl font-semibold text-white line-clamp-2 min-h-[60px]">
      {product.name}
    </h2>

    {/* Description */}
    <p className="text-sm text-gray-400 mt-3 line-clamp-3 min-h-[72px]">
      {product.description}
    </p>

    {/* Price */}
    <div className="mt-4 flex items-center justify-between">
      <span className="text-2xl font-bold text-white">
        ₹{product.price}
      </span>

      <span className="text-sm text-green-400">
        In Stock
      </span>
    </div>

    {/* Button */}
    <button
      onClick={() => addToCart(product)}
      className="w-full mt-auto py-3 active:scale-95 cursor-pointer rounded-xl bg-white text-gray-950 font-semibold hover:bg-gray-200 transition"
    >
      Add To Cart
    </button>
  </div>
</div>
  )
}

export default ProductCart