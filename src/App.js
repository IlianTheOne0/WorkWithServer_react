import AdvancedProduct from "./components/AdvancedProduct";

function App()
{
	return (
		<div className="App">
			<AdvancedProduct product={{ title: "Sample 1", price: 1200, category: "electronics" }}/>
			<AdvancedProduct product={{ title: "Sample 2", price: 1500, category: "furniture" }}/>
			<AdvancedProduct product={{ title: "    ", price: -50, category: "clothes" }}/>
			<AdvancedProduct product={{ title: "Sample 4" }}/>
			<AdvancedProduct product={{ title: "Sample 5", price: 25, category: "food" }}/>
			<AdvancedProduct product={{}}/>
		</div>
	)
}

export default App;