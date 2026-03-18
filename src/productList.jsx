import "./productList.css"
const productsList = [
    { id: 1, name: "T-Shirt", price: 499 },
    { id: 2, name: "Jeans", price: 999 },
    { id: 3, name: "Sneakers", price: 1999 },
    { id: 4, name: "Cap", price: 299 },
    { id: 5, name: "Hoodie", price: 1299 }
];


const Products = ({ cartItem, setCartItem }) => {

    function addToCart(product) {
        setCartItem(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { ...product, quantity: 1 }];
        }
        )
    }

    return (
        <div className="products">
            {
                productsList.map((product) => (
                    <li className="product" key={product.id}>
                        <h1>{product.name}</h1>
                        <h3>{product.price}</h3>
                        <button onClick={() => addToCart(product)}>Add to Cart</button>
                    </li>
                ))
            }
        </div>
    )
}

export default Products;