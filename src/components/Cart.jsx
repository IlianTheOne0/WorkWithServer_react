import { useReducer } from "react";

const initialState = { cart: [], total: 0 };
const products =
[
	{ id: 1, name: "Product 1", price: 10 },
	{ id: 2, name: "Product 2", price: 20 },
	{ id: 3, name: "Product 3", price: 30 }
]

function reducer(state, action)
{
	switch (action.type)
	{
		case "addItem":
		{
			const item = action.payload;
			const exists = state.cart.find(cartItem => cartItem.id === item.id);
			
			let newCart;

			if (exists) { newCart = state.cart.map(cartItem => cartItem.id === item.id ? {... cartItem, quantity: cartItem.quantity + 1} : cartItem); }
			else { newCart = [...state.cart, { ...item, quantity: 1 }]; }
			
			return {
				...state,
				cart: newCart,
				total: newCart.reduce((sum, item) => sum + item.price * item.quantity, 0)
			}
		}
		case "removeItem":
		{
			const item = action.payload;
			const newCart = state.cart.filter(cartItem => cartItem.id !== item.id);
			const newTotal = newCart.reduce((sum, item) => sum + item.price * item.quantity, 0);

			return {
				...state,
				cart: newCart,
				total: newTotal
			};
		}
		case "incrementQuantity":
		{
			const item = action.payload;
			const newCart = state.cart.map(cartItem => cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem);

			return {
				...state,
				cart: newCart,
				total: newCart.reduce((sum, item) => sum + item.price * item.quantity, 0)
			};
		}
		case "decrementQuantity":
		{
			const item = action.payload;
			let newCart = state.cart.map(cartItem => cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity - 1 } : cartItem);
			newCart = newCart.filter(cartItem => cartItem.quantity > 0);

			return {
				...state,
				cart: newCart,
				total: newCart.reduce((sum, item) => sum + item.price * item.quantity, 0)
			};
		}
		default: { return state; }
	}
}

function ShoppingCart()
{
	const [state, dispatch] = useReducer(reducer, initialState);

	return (
		<section>
			<h2>Products</h2>
			{
				products.map
				(
					product =>
					(
						<div key={product.id}>{product.name} - ${product.price}</div>,
						<button onClick={() => dispatch({ type: "addItem", payload: product })}>Add to Cart</button>
					)
				)
			}

			<h2>Cart</h2>
			{state.cart.length === 0 && <p>Cart is empty</p>}
			{
				state.cart.map
				(
					item =>
					(
						<div>
							{item.name} - ${item.price} x {item.quantity}

							<button onClick={() => dispatch({ type: "incrementQuantity", payload: item })}>+</button>
							<button onClick={() => dispatch({ type: "decrementQuantity", payload: item })}>-</button>
							<button onClick={() => dispatch({ type: "removeItem", payload: item })}>Remove</button>
						</div>
					)
				)
			}
			<h3>Total: ${state.total}</h3>
		</section>
	);
}

export default ShoppingCart;