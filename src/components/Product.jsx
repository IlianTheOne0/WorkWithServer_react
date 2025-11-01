import { usePriceValidator } from "../hooks/usePriceValidator";

import '../styles/Product.css';

function Product({ product })
{
	const isPriceValid = usePriceValidator(product.price)();

	return (
		<section className="product-container">
			<h2 className="product-title">{product.title}</h2>
			<p className="product-price"> Price: {isPriceValid ? `$${product.price.toFixed(2)}` : "N/A"} </p>
			<div className={`validation-status ${isPriceValid ? 'valid' : 'invalid'}`}>
				{isPriceValid ? "Valid Price" : "Invalid Price"}
			</div>
		</section>
	);
}

export default Product;