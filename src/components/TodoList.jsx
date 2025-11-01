import PropTypes from "prop-types";

import "../styles/TodoList.css";

function TodoList({ todos })
{
	return (
		todos.length === 0 ?
		(
			<div className="todo-list">
				<p>No todos available</p>
			</div>
		)
		:
		(
			<ul className="todo-list">
			{
				todos.map(todo => <li key={new Date().getTime() + Math.random()} className="todo-item">{todo}</li>)
			}
			</ul>
		)
	);
}

TodoList.propTypes =
{
	todos: PropTypes.arrayOf(PropTypes.string).isRequired
}

export default TodoList;