import useValidator from "../hooks/useValidator";

import "../styles/AtLeastOne.css";

function AtLeastOne({ items })
{
	const validator = useValidator(items);

	return (
		<section className="container">
			{
				validator() ?
				(
					<p>At least one item is present</p>
				)
				:
				(
					<p>No items available</p>
				)
			}
		</section>
	)
}

export default AtLeastOne;