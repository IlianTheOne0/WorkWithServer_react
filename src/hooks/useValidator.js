import { use, useCallback } from "react";

function useValidator(product)
{
	const allowedCategories = ["food", "clothes", "electronics"];

	return useCallback
	(
		() =>
		{
			const errors = {};
			
			if (!product || typeof product !== "object") { errors.general = "Product must be a valid object"; return { isVaild: false, errors }; }

			const { title, price, category } = product;
			if (typeof title !== "string" || title.trim().length < 3) { errors.title = "Title must be at least 3 characters long"; }
			if (!Number.isFinite(price) || price <= 0) { errors.price = "Price must be a positive number"; }
			if (typeof category !== "string" || !allowedCategories.includes(category.toLowerCase())) { errors.category = `Category must be one of: ${allowedCategories.join(", ")}`; }

			return { isValid: Object.keys(errors).length === 0, errors };
		}, [product]
	)
}

export default useValidator;