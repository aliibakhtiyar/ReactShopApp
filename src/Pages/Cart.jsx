import React from "react";
import { useCart } from "../Context/CartContext";
import { Navigate, useNavigate } from "react-router-dom";

const Cart = () => {
  const navigate = useNavigate()
  const {cart,cartTotal,removeItem,addToCart} = useCart()
  // console.log(cart);
  

  return cart.length === 0 ? (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">
            Your Cart is Empty
          </h1>

          <p className="text-gray-400 mt-3">
            Start shopping to add products to your cart.
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-8 px-8 py-3 bg-white text-gray-950 rounded-xl font-semibold"
          >
            Explore Products
          </button>
        </div>
      </div>
    ) :
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <h1 className="text-4xl font-bold mb-10">
          Shopping Cart
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">

          {/* Cart Items */}
<div className="lg:col-span-2 space-y-4">
  {cart.map((item) => (
    <div
      key={item.id}
      className="bg-gray-900 border border-gray-800 rounded-2xl p-3 sm:p-4 flex gap-3"
    >
      {/* Image */}
      <img
      onClick={()=>navigate(`/product/${item.id}`)}
        src={item.image}
        alt={item.name}
        className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-xl shrink-0"
      />

      {/* Content */}
      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div>
          <h2 className="text-sm sm:text-lg font-semibold line-clamp-2">
            {item.name}
          </h2>

          <p className="text-xs sm:text-sm text-gray-400 mt-1">
            Premium Product
          </p>

          <h3 className="text-lg sm:text-2xl font-bold mt-2">
            ₹{item.price.toLocaleString()}
          </h3>
        </div>

        {/* Quantity */}
        <div className="flex items-center gap-2 mt-3">
          <button
            onClick={() => removeItem(item.id)}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gray-800 hover:bg-gray-700"
          >
            -
          </button>

          <span className="text-sm sm:text-base w-6 text-center">
            {item.quantity}
          </span>

          <button
            onClick={() => addToCart(item)}
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gray-800 hover:bg-gray-700"
          >
            +
          </button>

          <button
            onClick={() => removeItem(item.id, true)}
            className="ml-auto text-xs sm:text-sm text-red-400 hover:text-red-300"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  ))}
</div>

          {/* Order Summary */}
          <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 h-fit sticky top-20">
            <h2 className="text-2xl font-semibold mb-6">
              Order Summary
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between text-gray-400">
                <span>Subtotal</span>
                <span>₹{cartTotal.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-gray-400">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div className="border-t border-gray-800 pt-4 flex justify-between text-xl font-bold">
                <span>Total</span>
                <span>₹{cartTotal.toLocaleString()}</span>
              </div>
            </div>

            <button
             onClick={()=>navigate('/checkout')}
            className="w-full mt-8 py-4 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition">
              Proceed to Checkout
            </button>

            <button 
            onClick={()=>navigate('/')}
            className="w-full mt-3 py-4 rounded-xl border border-gray-700 hover:bg-gray-800 transition">
              Continue Shopping
            </button>
          </div>

        </div>
      </div>
    </div>
    }

export default Cart;