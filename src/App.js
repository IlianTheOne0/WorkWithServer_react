import Product from "./components/Product";

function App()
{
	return (
		<div className="App">
			<Product product={{ title: "Sample Product 1", price: 29.99 }} />
			<Product product={{ title: "Sample Product 2", price: -10 }} />
			<Product product={{ title: "Sample Product 3", price: "29.99" }} />
			<Product product={{ title: "Sample Product 4", price: 0 }} />
			<Product product={{ title: "Sample Product 4", price: null }} />
		</div>
	)
}

export default App;