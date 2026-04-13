import { useSelector } from "react-redux";
import { useAppSelector } from "../hooks/redux";

function AddToCartFooter() {
  const cartValue = useAppSelector(
    (state) => state.productCartReducer.products,
  );
  return (
    <div className="fixed bottom-0  w-full  bg-thrid  h-16  border-t border-default">
      <div className=" flex  justify-between items-center  px-10 py-2  ">
        <div className="text-black">
          {" "}
          Item Added : {cartValue.at(cartValue.length - 1)?.name} *{" "}
          {cartValue.at(cartValue.length - 1)?.quantity}{" "}
          <span className="bg-primary p-2 rounded-md text-white">
            Total: {cartValue.length}
          </span>
        </div>
        <button className="bg-primary rounded-md text-white text-sm p-2 font-bold  ">
          Go To Cart
        </button>
      </div>
    </div>
  );
}

export default AddToCartFooter;
