import { useReducer } from "react";

const initialState = { name: "", email: "" };

function reducer(state, action)
{
	switch (action.type)
	{
		case "setName": { return { ...state, name: action.payload }; }
		case "setEmail": { return { ...state, email: action.payload }; }
		case "reset": { return initialState; }
		default: { return state; }
	}
}

function Auth()
{
	const [state, dispatch] = useReducer(reducer, initialState);

	return (
		<section>
			<input type="text" value={state.name} placeholder="Name" onChange={(event) => dispatch({ type: "setName", payload: event.target.value })}/>
			<input type="text" value={state.email} placeholder="Email" onChange={(event) => dispatch({ type: "setEmail", payload: event.target.value })}/>

			<button onClick={() => dispatch({ type: "reset" })}>Reset</button>
			<p>{JSON.stringify(state)}</p>
		</section>
	);
}

export default Auth;