import AtLeastOne from "./components/AtLeastOne";

function App()
{
	return (
		<div className="App">
			<AtLeastOne items={['Item 1', 'Item 2']} />
			<AtLeastOne items={[]} />
			<AtLeastOne items={null} />
		</div>
	)
}

export default App;