import TodoList from "./components/TodoList";

import "./styles/App.css";

function App()
{
	return (
		<div className="App">
			<h1>Todo List</h1>

			<TodoList todos={["To buy bread", "To wash dishes"]}/>
			<TodoList todos={[]}/>
			<TodoList todos={[123, "To wash dishes"]}/>
		</div>
	);
}

export default App;