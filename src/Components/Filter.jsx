import React from "react";
import { initialProducts } from "../Data/Product";

const availableCategories = [
  "All",
  ...new Set(initialProducts.map((p) => p.category)),
];

const Filter = ({ filter, setFilter}) => {
  return (
    <div className="flex items-center gap-3 w-full px-4 md:px-33 py-6 overflow-auto ">
      <h1 className="text-white text-center text-xl" >Filter:</h1>
      {availableCategories.map((category) => (
        <button
          key={category}
          onClick={() => setFilter(category)}
          className={`px-4 py-2 rounded-full border cursor-pointer transition
            ${
              filter === category
                ? "bg-white text-black"
                : "bg-white/5 text-white border-white/10"
            }`}
        >
          {category}
        </button>
      ))}
    </div>
  );
};

export default Filter;