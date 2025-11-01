import UserCard from "../UserCard";

import UserCardData from "../../assets/tests/UserCardData.json";

function UserCardTests()
{
	const data = UserCardData;
	
	return (
		<section>
			<h1>UserCard Component Tests</h1>
			
			{
				data.map
				(
					(item, index) =>
					{
						return (
							<div key={index} style={{ marginBottom: "20px" }}>
								<h3>Test Case {index + 1}. {item.name}:</h3>
								<UserCard user={item.user}/>
							</div>
						);
					}
				)
			}
		</section>
	)
}

export { UserCardTests };