import { createContext } from "react";
import { ToastContainer, toast,Bounce } from 'react-toastify';
import { initialProducts } from "../data/product";
import { useState, useContext, useMemo } from "react";

const CartContext = createContext();

export const CartProvider = (props) => {
    const [cart, setCart] = useState([]);
    const addToCart = (product) => {
        toast.success('Item Added to Cart', {
            position: "top-right",
            autoClose: 1200,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
        setCart((prev) => {
            const existingItem = prev.find(item => item.id === product.id)
            if (existingItem) {
                return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            else {
                return [...prev, { ...product, quantity: 1 }];
            }
        })
    }
    const removeItem = (productId, removeAll = false) => {
         toast.success('Item Removed to Cart', {
            position: "top-right",
            autoClose: 1200,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
         });
        setCart((prev) => {
            const existingItem = prev.find(item => item.id === productId)
            if (!existingItem) return prev;
            if (removeAll || existingItem.quantity === 1) {
                return prev.filter(item => item.id !== productId)
            }
            else {
                return prev.map(item => item.id === productId ? { ...item, quantity: item.quantity - 1 } : item)
            }
        })
    }



    const clearCart = () => setCart([]);

    const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart]);
    const cartTotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart]);

    const products = initialProducts;
    // console.log(cart);

    return (
        <CartContext.Provider value={{ products, cartCount, cart, addToCart, clearCart, cartTotal, removeItem }}>
            {props.children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);