import "../styles/UserCard.css";

import PropTypes from "prop-types";

function UserCard({ user })
{
	return (
		<div className="user-card">
			<h2>{user.name}</h2>
			<p>Age: {user.age}</p>
			<p>Email: {user.email}</p>
		</div>
	)
}

UserCard.propTypes =
{
	user: PropTypes.shape
	(
		{
			name: PropTypes.string.isRequired,
			age: PropTypes.number.isRequired,
			email: PropTypes.string.isRequired
		}
	).isRequired
};

export default UserCard;