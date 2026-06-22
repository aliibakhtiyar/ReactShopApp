import React from "react";
import {
  CircleCheckBig,
  User,
  Mail,
  Phone,
  MapPin,
  Globe,
  CreditCard,
  Package,
  CalendarDays,
  ReceiptText,
  ArrowLeft,
  House,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const OrderConfirmation = ({ orderData }) => {
  console.log(orderData);
  
  const navigate = useNavigate();

  if (!orderData) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">
        No Order Found
      </div>
    );
  }

  const {
    orderId,
    customer,
    products,
    totalAmount,
    orderDate,
  } = orderData;

  const {
    firstName,
    lastName,
    email,
    phone,
    address,
    city,
    state,
    postalCode,
    country,
    paymentMethod,
  } = customer;

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-10">
      <div className="max-w-5xl mx-auto">

        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition"
        >
          <ArrowLeft size={18} />
          Back to Home
        </button>

        <div className="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden">

          {/* Success Banner */}
          <div className="p-10 text-center border-b border-gray-800">
            <CircleCheckBig
              size={90}
              className="mx-auto text-green-500 mb-5"
            />

            <h1 className="text-4xl font-bold">
              Order Confirmed 🎉
            </h1>

            <p className="text-gray-400 mt-3">
              Your order has been successfully placed.
            </p>
          </div>

          <div className="p-8">

            {/* Order Information */}
            <h2 className="text-2xl font-semibold mb-5">
              Order Information
            </h2>

            <div className="grid md:grid-cols-2 gap-5 mb-10">

              <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 flex items-center gap-4">
                <ReceiptText className="text-green-400" />
                <div>
                  <p className="text-gray-400 text-sm">
                    Order ID
                  </p>
                  <p className="font-medium">
                    #{orderId}
                  </p>
                </div>
              </div>

              <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 flex items-center gap-4">
                <CalendarDays className="text-blue-400" />
                <div>
                  <p className="text-gray-400 text-sm">
                    Order Date
                  </p>
                  <p className="font-medium">
                    {orderDate}
                  </p>
                </div>
              </div>

            </div>

            {/* Delivery Details */}
            <h2 className="text-2xl font-semibold mb-5">
              Delivery Details
            </h2>

            <div className="grid md:grid-cols-2 gap-4 mb-10">

              <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 flex gap-3">
                <User className="text-gray-400" />
                <div>
                  <p className="text-gray-400 text-sm">
                    Full Name
                  </p>
                  <p>
                    {firstName} {lastName}
                  </p>
                </div>
              </div>

              <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 flex gap-3">
                <Mail className="text-gray-400" />
                <div>
                  <p className="text-gray-400 text-sm">
                    Email
                  </p>
                  <p>{email}</p>
                </div>
              </div>

              <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 flex gap-3">
                <Phone className="text-gray-400" />
                <div>
                  <p className="text-gray-400 text-sm">
                    Phone
                  </p>
                  <p>{phone}</p>
                </div>
              </div>

              <div className="bg-gray-950 border border-gray-800 rounded-xl p-4 flex gap-3">
                <CreditCard className="text-green-400" />
                <div>
                  <p className="text-gray-400 text-sm">
                    Payment
                  </p>
                  <p>{paymentMethod}</p>
                </div>
              </div>

              <div className="md:col-span-2 bg-gray-950 border border-gray-800 rounded-xl p-4 flex gap-3">
                <MapPin className="text-red-400" />
                <div>
                  <p className="text-gray-400 text-sm">
                    Address
                  </p>
                  <p>
                    {address}, {city}, {state}
                  </p>
                </div>
              </div>

              <div className="md:col-span-2 bg-gray-950 border border-gray-800 rounded-xl p-4 flex gap-3">
                <Globe className="text-blue-400" />
                <div>
                  <p className="text-gray-400 text-sm">
                    Country & Postal Code
                  </p>
                  <p>
                    {country} - {postalCode}
                  </p>
                </div>
              </div>

            </div>

            {/* Products */}
            <h2 className="text-2xl font-semibold mb-5">
              Ordered Products
            </h2>

            <div className="space-y-4">

              {products?.length > 0 ? (
                products.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-gray-950 border border-gray-800 rounded-xl p-4"
                  >
                    <div className="flex items-center gap-4">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 rounded-xl object-cover"
                      />

                      <div>
                        <div className="flex items-center gap-2">
                          <Package
                            size={18}
                            className="text-blue-400"
                          />
                          <h3 className="font-medium">
                            {item.name}
                          </h3>
                        </div>

                        <p className="text-sm text-gray-400">
                          Quantity: {item.quantity}
                        </p>
                      </div>

                    </div>

                    <div className="font-semibold text-lg">
                      ₹
                      {(
                        item.price * item.quantity
                      ).toLocaleString()}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 text-gray-400">
                  No products found
                </div>
              )}

            </div>

            {/* Total */}
            <div className="mt-10 bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/20 rounded-2xl p-6 flex justify-between items-center">

              <div>
                <p className="text-gray-400">
                  Total Amount Paid
                </p>

                <h2 className="text-3xl font-bold">
                  ₹{totalAmount.toLocaleString()}
                </h2>
              </div>

              <CircleCheckBig
                size={40}
                className="text-green-500"
              />

            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-8">

              <button
                onClick={() => navigate("/")}
                className="flex-1 py-4 bg-white text-black rounded-xl font-semibold hover:bg-gray-200 transition flex items-center justify-center gap-2"
              >
                <House size={18} />
                Continue Shopping
              </button>

              <button
                onClick={() => window.print()}
                className="flex-1 py-4 border border-gray-700 rounded-xl hover:bg-gray-800 transition"
              >
                Download Invoice
              </button>

            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;