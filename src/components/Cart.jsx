/* import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeFromCart } from "../featurs/shopcart/cartSlice";

function Cart() {
  const { items: cartItems, totalPrice } = useSelector((state) => state.cart);
  const [quantities, setQuantities] = useState(
    cartItems.reduce((acc, item) => {
      acc[item.id] = item.quantity || 1;
      return acc;
    }, {})
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleUpdateQuantity = (id, quantity) => {
    setQuantities({ ...quantities, [id]: quantity });
    // Optional: You can dispatch an action to update Redux store quantity here
    // dispatch(updateQuantity({ id, quantity }))
  };

  return (
    <div className="wrapper">
      <div className="cart-page-container">
        <div className="cart-container">
          <h2>Your Cart</h2>

          {cartItems.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} />
                <div className="cart-item-details">
                  <h3>{item.title}</h3>
                  <p>Price: ${item.price}</p>
                  <div>
                    <input
                      type="number"
                      min="1"
                      value={quantities[item.id]}
                      onChange={(e) =>
                        handleUpdateQuantity(item.id, parseInt(e.target.value))
                      }
                    />
                    <button onClick={() => handleUpdateQuantity(item.id, quantities[item.id])}>
                      Update
                    </button>
                    <button onClick={() => handleRemoveItem(item.id)}>Remove</button>
                  </div>
                </div>
              </div>
            ))
          )}

          <div className="cart-total">
            <p>Total price: ${totalPrice}</p>
          </div>
          <button className="back-button" onClick={() => navigate("/")}>
            Back to shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
 */

import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  removeFromCart,
  updateQuantity,
  decreaseQuantity,
  clearCart,
} from "../featurs/shopcart/cartSlice";

function Cart() {
  const { items: cartItems, totalPrice } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="wrapper">
      <div className="cart-page-container">
        <div className="cart-container">
          <h2>Your Cart</h2>

          {cartItems.length === 0 ? (
            <p>Your cart is empty</p>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} />
                <div className="cart-item-details">
                  <h3>{item.title}</h3>
                  <p>Price: ${item.price}</p>
                  <div>
                    <button onClick={() => dispatch(decreaseQuantity(item.id))}>
                      -
                    </button>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        dispatch(
                          updateQuantity({
                            id: item.id,
                            quantity: parseInt(e.target.value),
                          })
                        )
                      }
                    />
                    <button onClick={() => dispatch(updateQuantity({ id: item.id, quantity: item.quantity + 1 }))}>
                      +
                    </button>
                    <button onClick={() => dispatch(removeFromCart(item.id))}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}

          <div className="cart-total">
            <p>Total price: ${totalPrice.toFixed(2)}</p>
          </div>

          <div className="cart-actions">
            <button onClick={() => dispatch(clearCart())}>Clear Cart</button>
            <button className="back-button" onClick={() => navigate("/")}>
              Back to shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
