import { useReducer, useEffect } from "react";

const initialState =
{
	cart: [],
	
	total: 0,
	finalTotal: 0,

	discountAmount: 0,
	deliveryCost: 0,
	
	taxRate: 0.05,
	taxAmount: 0
}
const products =
[
	{ id: 1, name: "Product 1", price: 10 },
	{ id: 2, name: "Product 2", price: 20 },
	{ id: 3, name: "Product 3", price: 30 }
]

function calcCartTotal(cart) { return cart.reduce((sum, item) => sum + item.price * item.quantity, 0); }
function getUpdatedTotal(newCart, state)
{
	const total = calcCartTotal(newCart);
	const deliveryCost = total > 0 && total < 200 ? 50 : 0;
	const totalWithoutDiscount = total - state.discountAmount;

	const taxAmount = totalWithoutDiscount * state.taxRate;
	
	const finalTotal = totalWithoutDiscount + taxAmount + deliveryCost;

	return { ...state, cart: newCart, total, deliveryCost, taxAmount, finalTotal };
}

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
			
			return getUpdatedTotal(newCart, state);
		}
		case "removeItem":
		{
			const item = action.payload;
			const newCart = state.cart.filter(cartItem => cartItem.id !== item.id);

			return getUpdatedTotal(newCart, state);
		}
		case "incrementQuantity":
		{
			const item = action.payload;
			const newCart = state.cart.map(cartItem => cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem);

			return getUpdatedTotal(newCart, state);
		}
		case "decrementQuantity":
		{
			const item = action.payload;
			let newCart = state.cart.map(cartItem => cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity - 1 } : cartItem);
			newCart = newCart.filter(cartItem => cartItem.quantity > 0);

			return getUpdatedTotal(newCart, state);
		}
		case "applyDiscount":
		{
			const newState = { ...state, discountAmount: action.payload };
			return getUpdatedTotal(state.cart, newState);	
		}
		case "clearCart": { return initialState; }
		default: { return state; }
	}
}

const init = (initialValue) =>
{
	try
	{
		const savedCart = localStorage.getItem("shoppingCart");
		if (!savedCart) { return initialValue; }

		const parsedCart = JSON.parse(savedCart);

		const stateWithLoadedCart = { ...initialValue, cart: parsedCart.cart || [], discountAmount: parsedCart.discountAmount || 0 };
		return getUpdatedTotal(stateWithLoadedCart.cart, stateWithLoadedCart);
	}
	catch (error) { console.error("Failed to load cart from localStorage:", error); return initialValue; }
}

function ShoppingCart()
{
	const [state, dispatch] = useReducer(reducer, initialState, init);

	useEffect(() => { localStorage.setItem("shoppingCart", JSON.stringify(state)); }, [state]);

	return (
		<section>
			<h2>Products</h2>
			{
				products.map
				(
					(product, index) =>
					(
						<div style={{marginBottom: index === products.length - 1 ? '0' : '5px'}} key={product.id}>
							{product.name} - ${product.price}
							<button style={{marginLeft: "10px", width: "100px"}} onClick={() => dispatch({ type: "addItem", payload: product })}>Add to Cart</button>
						</div>
					)
				)
			}

			<h2>Cart</h2>
			{state.cart.length === 0 && <p>Cart is empty</p>}
			{
				state.cart.map
				(
					(item, index) =>
					(
						<div style={{marginBottom: index === state.cart.length - 1 ? '0' : '5px'}} key={item.id}>
							{item.name} - ${item.price} x {item.quantity}

							<button style={{marginLeft: "10px", width: "30px"}} onClick={() => dispatch({ type: "incrementQuantity", payload: item })}>+</button>
							<button style={{marginLeft: "5px", width: "30px"}} onClick={() => dispatch({ type: "decrementQuantity", payload: item })} disabled={item.quantity === 1}>-</button>
							<button style={{marginLeft: "10px", width: "100px"}} onClick={() => dispatch({ type: "removeItem", payload: item })}>Remove</button>
						</div>
					)
				)
			}

			{state.cart.length > 0 &&
				(
					<div>
						<button style={{marginTop: "10px", width: "200px"}} onClick={() => dispatch({ type: "applyDiscount", payload: 10 })}>Apply $10 Discount</button>
						<button style={{marginLeft: "10px", width: "200px"}} onClick={() => dispatch({ type: "applyDiscount", payload: 0 })}>Remove Discount</button>

						<hr/>

						<p>Total: ${state.total.toFixed(2)}</p>
						<p>Discount: -${state.discountAmount.toFixed(2)}</p>
						<p>Delivery Cost: ${state.deliveryCost.toFixed(2)}</p>
						<p>Tax (5%): ${state.taxAmount.toFixed(2)}</p>
						<h3>Final Total: ${state.finalTotal.toFixed(2)}</h3>
					</div>
				)
			}

			<button style={{width: "100px"}} onClick={() => dispatch({ type: "clearCart" })} disabled={state.cart.length === 0}>Clear Cart</button>
		</section>
	);
}

export default ShoppingCart;