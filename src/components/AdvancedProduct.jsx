import useValidator from "../hooks/useValidator";

import "../styles/AdvancedProduct.css";

function AdvancedProduct({ product })
{
	const validatorProduct = useValidator(product);
	const { isValid, errors } = validatorProduct();

	return (
		<section className={`advanced-product-container ${isValid ? 'valid' : 'invalid'}`}>
			<h2>{product.title || "Untitled"}</h2>
			<p>Price: ${product.price?.toFixed(2) || "N/A"}</p>
			<p>Category: {product.category || "Uncategorized"}</p>

			<div className="validation-status">
				{
					isValid ?
					(<p className="valid-message">This product is valid</p>)
					:
					(
						<div className="error-messages">
							<p className="invalid-message">This product has the following errors:</p>
							<ul className="errors-list">
								{
									Object
									.values(errors)
									.map
									(
										(error, index) =>
										(<li key={index} className="error-item">{error}</li>)
									)
								}
							</ul>
						</div>
					)
				}
			</div>
		</section>
	);
}

export default AdvancedProduct;