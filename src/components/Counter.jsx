import { useReducer } from "react";

function reducer(state, action)
{
	switch (action.type)
	{
		case "increment": return { count: state.count + 1 };
		case "decrement": return { count: state.count - 1 };
		default: { return state }
	}
}

function Counter()
{
	const [state, dispatch] = useReducer(reducer, { count: 0 });
	return (
		<section>
			<h1>Count: {state.count}</h1>
			
			<button onClick={() => dispatch({ type: "increment" })}>Increment</button>
			<button onClick={() => dispatch({ type: "decrement" })}>Decrement</button>
		</section>
	);
}

export default Counter;