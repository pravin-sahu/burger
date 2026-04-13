import React from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

function Header() {
  
  return (
    <header className="shadow-md bg-primary tracking-wide relative z-50 sticky  top-0">
      <section className="flex items-center  justify-between flex-wrap gap-5 relative  sm:px-10 px-4 border-b border-gray-300 lg:min-h-[70px] max-lg:min-h-[60px]">
        <Link to={"/"}>
          <h1 className=" text-2xl font-bold text-white ">Bun Pav</h1>
        </Link>

        <Link
          className=" flex items-center gap-1 border rounded-md p-1 bg-secondary  text-black"
          to={"/cart"}
        >
          Cart <FaShoppingCart />
        </Link>
      </section>

      <div className="flex items-center  justify-center px-10 overflow-x-auto">
        <div className=" flex flex-wrap gap-4 items-center justify-center mx-auto py-2">
          <span className="text-primary text-sm font-medium bg-red-50 px-3 py-1.5 tracking-wide rounded-full">
            Images
          </span>
           <span className="text-primary text-sm font-medium bg-red-50 px-3 py-1.5 tracking-wide rounded-full">
            Images
          </span>
           <span className="text-primary text-sm font-medium bg-red-50 px-3 py-1.5 tracking-wide rounded-full">
            Images
          </span>
           <span className="text-primary text-sm font-medium bg-red-50 px-3 py-1.5 tracking-wide rounded-full">
            Images
          </span>
           <span className="text-primary text-sm font-medium bg-red-50 px-3 py-1.5 tracking-wide rounded-full">
            Images
          </span>
           <span className="text-primary text-sm font-medium bg-red-50 px-3 py-1.5 tracking-wide rounded-full">
            Images
          </span>
           <span className="text-primary text-sm font-medium bg-red-50 px-3 py-1.5 tracking-wide rounded-full">
            Images
          </span>

        </div>
      </div>
    </header>
  );
}

export default Header;
