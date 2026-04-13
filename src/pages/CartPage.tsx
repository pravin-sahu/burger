import React from "react";
import { useAppSelector } from "../hooks/redux";
import CartComponent from "../components/CartComponent";

function CartPage() {
  const cartValue = useAppSelector(
    (state) => state.productCartReducer.products,
  );
  return (
    <div className="max-w-5xl max-lg:max-w-2xl mx-auto bg-white p-4">
      <div className="border-b border-gray-300 pb-4">
        <h2 className="text-slate-900 text-2xl font-semibold">Shopping Cart</h2>
      </div>
      {cartValue.map((value) => (
        <CartComponent
          category={value.category}
          type={value.type}
          name={value.name}
          id={value.id}
          price={value.price}
          quantity={value.quantity}
        />
      ))}
    </div>
  );
}

export default CartPage;
