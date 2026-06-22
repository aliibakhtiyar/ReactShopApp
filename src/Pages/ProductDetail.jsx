import React, { useEffect, useState } from 'react'
import { useNavigate,useParams } from 'react-router-dom'
import { initialProducts } from '../Data/product'
import { useCart } from '../Context/CartContext';

const ProductDetail = () => {
    const {addToCart} = useCart()
  const navigate = useNavigate();
  const {id} = useParams()
  const [product,setProduct] = useState();

  useEffect(()=>{
    setProduct(initialProducts.find(data=>data.id ==id))
  },[])
  console.log(product);
  
 if (!product) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <h1 className="text-white text-3xl">Product Not Found</h1>
      </div>
    );
  }

  return (
    
    <div className="min-h-screen bg-gray-950 text-white px-6 py-12">
      <div className="max-w-7xl mx-auto mb-8">
  <button
    onClick={() => navigate(-1)}
    className="flex items-center gap-2 text-gray-400 hover:text-white transition"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth={2}
      stroke="currentColor"
      className="w-5 h-5"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M15.75 19.5L8.25 12l7.5-7.5"
      />
    </svg>

    <span>Back</span>
  </button>
</div>
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">

        {/* Product Image */}
        <div className="bg-gray-900 rounded-3xl overflow-hidden border border-gray-800">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[550px] object-cover"
          />
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center">
          
          <span className="w-fit px-4 py-2 rounded-full bg-gray-800 text-gray-300 text-sm">
            {product.category}
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mt-4">
            {product.name}
          </h1>

          <p className="text-gray-400 mt-6 leading-relaxed text-lg">
            {product.description}
          </p>

          {/* Price */}
          <div className="flex items-center gap-4 mt-8">
            <span className="text-4xl font-bold text-white">
              ₹{product.price}
            </span>

            <span className="text-xl text-gray-500 line-through">
              ₹{product.price + 5000}
            </span>

            <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-sm">
              20% OFF
            </span>
          </div>

          {/* Stock */}
          <p className="mt-4 text-green-400 font-medium">
            ✓ In Stock
          </p>

          {/* Buttons */}
          <div className="flex gap-4 mt-8">
            <button 
            onClick={ ()=>addToCart(product)}
            className="px-8 py-4 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition">
              Add to Cart
            </button>

            <button className="px-8 py-4 rounded-xl border border-gray-700 hover:bg-gray-900 transition">
              Buy Now
            </button>
          </div>

          {/* Extra Info */}
          <div className="mt-10 border-t border-gray-800 pt-6 space-y-3 text-gray-400">
            <p>🚚 Free Delivery</p>
            <p>🔄 7 Days Return Policy</p>
            <p>🛡️ 1 Year Warranty</p>
          </div>

        </div>
      </div>
    </div>
  );
};


export default ProductDetail