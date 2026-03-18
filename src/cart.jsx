import "./cart.css"
import { useState } from "react";

const Cart = ({ cartItem, setCartItem }) => {

    function addQuantity(id) {
        setCartItem(prev => prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
    }

    function removeQuantity(id) {
        setCartItem(prev => prev.map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item).filter(item => item.quantity > 0));
    }

    function removeItem(id) {
        setCartItem(prev => prev.filter(item => item.id !== id));
    }

    function clearCart() {
        setCartItem([]);
    }


    const totalAmount = cartItem.reduce((acc, item) => {
        return acc + item.price * item.quantity;
    }, 0)


    return (
        <div className="cart">
            <h1>Cart Items</h1>
            <h4>Cart Items total amount is {totalAmount}</h4>
            <button onClick={clearCart}>Clear Cart</button>
            <div className="item">
                {
                    cartItem.length === 0 ? <h1>Cart is empty.</h1> :
                        cartItem.map((item) => {
                            return (
                                <li className="cartItem" key={item.id}>
                                    <h2>{item.name}</h2>
                                    <h3>{item.price}</h3>
                                    <button onClick={() => removeQuantity(item.id)}>-</button>
                                    <p>{item.quantity}</p>
                                    <button onClick={() => addQuantity(item.id)}>+</button>
                                    <button onClick={() => removeItem(item.id)}>Remove item</button>
                                </li>
                            )
                        })
                }
            </div>
        </div>
    )
}

export default Cart;