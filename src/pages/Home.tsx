import React, { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { fetchProducts } from "../service/product";
import type { productType } from "../types/productType";
import { toast } from "sonner";
import AddToCartFooter from "../components/AddToCartFooter";

function Home() {
  const [product, setProduct] = useState<productType[]>();

  const fetchProduct = async () => {
    try {
      const res = await fetchProducts();
      setProduct(res.data);
    } catch (error) {
      toast(" error while fetching product.");
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);
  return (<>
    <div className="grid grid-cols-1 lg:grid-cols-3">
      {product?.map((value) => (
        <ProductCard
          id={value.id}
          name={value.name}
          category={value.category}
          type={value.type}
          price={value.price}
          key={value.id}

        />

      ))}
      

      
    </div>
     <AddToCartFooter/>

    </>
  );
}

export default Home;
