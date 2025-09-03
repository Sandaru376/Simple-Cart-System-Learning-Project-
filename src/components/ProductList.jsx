import React, { useEffect } from "react";
import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../featurs/shopcart/productSlice";
import { addToCart } from "../featurs/shopcart/cartSlice";

function ProductList() {
  const { items: product, status } = useSelector((state) => state.products);
  const dispatch = useDispatch();

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === "loading") return <p>Loading products...</p>;
  if (status === "failed") return <p>Failed to load products..please try again</p>;

  return (
    <>
      <Navbar />
      <div className="product-list">
        {product.map((value) => (
          <div key={value.id} className="product-card">
            <img src={value.image} alt={value.title} />
            <h2>
              {value.title.length > 20
                ? `${value.title.slice(0, 20)}...`
                : value.title}
            </h2>
            <p>Price: ${value.price}</p>
            <button onClick={()=>dispatch(addToCart(value))}>Add to cart</button>
          </div>
        ))}
      </div>
    </>
  );
}

export default ProductList;
