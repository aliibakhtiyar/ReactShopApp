import React, { useState } from "react";
import { useCart } from "../Context/CartContext";
import OrderConfirmation from "./OrderConfirmation";

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();

  const [isConfirmed, setIsConfirmed] = useState(false);
  const [order, setOrder] = useState(null);

  const [deliveryDetails, setDeliveryDetails] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
    paymentMethod: "",
  });

  const handleChange = (e) => {
    setDeliveryDetails({
      ...deliveryDetails,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const orderData = {
      orderId: Date.now(),
      customer: deliveryDetails,
      products: [...cart],
      totalAmount: cartTotal,
      orderDate: new Date().toLocaleString(),
    };

    setOrder(orderData);
    setIsConfirmed(true);

    clearCart();
  };

  if (isConfirmed && order) {
    return <OrderConfirmation orderData={order} />;
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold mb-10">Checkout</h1>

        <form onSubmit={handleSubmit}>
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Shipping */}
            <div className="lg:col-span-2 bg-gray-900 border border-gray-800 rounded-3xl p-8">
              <h2 className="text-2xl font-semibold mb-6">
                Shipping Information
              </h2>

              <div className="grid md:grid-cols-2 gap-5">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={deliveryDetails.firstName}
                  onChange={handleChange}
                  className="bg-gray-950 border border-gray-800 rounded-xl p-4"
                  required
                />

                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={deliveryDetails.lastName}
                  onChange={handleChange}
                  className="bg-gray-950 border border-gray-800 rounded-xl p-4"
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={deliveryDetails.email}
                  onChange={handleChange}
                  className="bg-gray-950 border border-gray-800 rounded-xl p-4 md:col-span-2"
                  required
                />

                <input
                  type="text"
                  name="phone"
                  placeholder="Phone"
                  value={deliveryDetails.phone}
                  onChange={handleChange}
                  className="bg-gray-950 border border-gray-800 rounded-xl p-4 md:col-span-2"
                  required
                />

                <input
                  type="text"
                  name="address"
                  placeholder="Address"
                  value={deliveryDetails.address}
                  onChange={handleChange}
                  className="bg-gray-950 border border-gray-800 rounded-xl p-4 md:col-span-2"
                  required
                />

                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={deliveryDetails.city}
                  onChange={handleChange}
                  className="bg-gray-950 border border-gray-800 rounded-xl p-4"
                  required
                />

                <input
                  type="text"
                  name="state"
                  placeholder="State"
                  value={deliveryDetails.state}
                  onChange={handleChange}
                  className="bg-gray-950 border border-gray-800 rounded-xl p-4"
                  required
                />

                <input
                  type="text"
                  name="postalCode"
                  placeholder="Postal Code"
                  value={deliveryDetails.postalCode}
                  onChange={handleChange}
                  className="bg-gray-950 border border-gray-800 rounded-xl p-4"
                  required
                />

                <input
                  type="text"
                  name="country"
                  placeholder="Country"
                  value={deliveryDetails.country}
                  onChange={handleChange}
                  className="bg-gray-950 border border-gray-800 rounded-xl p-4"
                  required
                />
              </div>

              {/* Payment */}
              <h2 className="text-2xl font-semibold mt-10 mb-6">
                Payment Method
              </h2>

              <div className="space-y-4">
                <label className="flex gap-3 bg-gray-950 p-4 rounded-xl border border-gray-800">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Credit Card"
                    onChange={handleChange}
                    required
                  />
                  Credit / Debit Card
                </label>

                <label className="flex gap-3 bg-gray-950 p-4 rounded-xl border border-gray-800">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="UPI"
                    onChange={handleChange}
                  />
                  UPI Payment
                </label>

                <label className="flex gap-3 bg-gray-950 p-4 rounded-xl border border-gray-800">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash On Delivery"
                    onChange={handleChange}
                  />
                  Cash On Delivery
                </label>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-gray-900 border border-gray-800 rounded-3xl p-6 h-fit sticky top-6">
              <h2 className="text-2xl font-semibold mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 border-b border-gray-800 pb-6 mb-6">
                {cart.length > 0 ? (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 object-cover rounded-xl"
                      />

                      <div className="flex-1">
                        <h3 className="text-sm font-medium line-clamp-1">
                          {item.name}
                        </h3>

                        <p className="text-xs text-gray-400">
                          Qty: {item.quantity}
                        </p>
                      </div>

                      <span className="text-sm font-semibold">
                        ₹{(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400">Cart is empty</p>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>₹{cartTotal.toLocaleString()}</span>
                </div>

                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span>Free</span>
                </div>

                <div className="flex justify-between text-gray-400">
                  <span>Tax</span>
                  <span>₹0</span>
                </div>

                <div className="border-t border-gray-800 pt-4 flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span>₹{cartTotal.toLocaleString()}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-8 py-4 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition"
              >
                Place Order
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;