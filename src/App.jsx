import Cart from "./cart";
import Products from "./productList";
import { useState } from "react";
import "./App.css"
function App() {

  const [cartItem, setCartItem] = useState([]);

  return (
    <div className="app">
      <Products cartItem={cartItem} setCartItem={setCartItem} />
      <Cart cartItem={cartItem} setCartItem={setCartItem} />
    </div>
  )
}

export default App;