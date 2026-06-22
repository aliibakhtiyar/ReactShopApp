import React from "react";
import { User, ShoppingCart } from "lucide-react";
import { useCart } from "../Context/CartContext";
import { Link, useNavigate } from "react-router-dom";


const Navbar = () => {
  const navigate = useNavigate()
  const {cartCount} = useCart()
  return (
    <nav className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-lg border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        
        {/* Profile */}
        <button 
        className="p-2 rounded-full hover:bg-white/5 transition-all duration-300">
          <User size={22} className="text-white" />
        </button>

        {/* Logo */}
        <h1 
        onClick={() => navigate("/")}
        className="text-xl md:text-2xl font-semibold tracking-wider text-white">
          丂んのｱ
        </h1>

        {/* Cart */}
        <Link
        to={"/cart"}
        >
        <button 

        className="relative p-2 rounded-full hover:bg-white/5 transition-all duration-300">
          <ShoppingCart size={22} className="text-white" />

         
            {cartCount > 0 && ( <span className="absolute -top-1 -right-1 flex items-center justify-center w-4 h-4 text-[10px] font-bold rounded-full bg-white text-black">{cartCount}</span>)}

        </button>
        </Link>

      </div>
    </nav>
  );
};

export default Navbar;