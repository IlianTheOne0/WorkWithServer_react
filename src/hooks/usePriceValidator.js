import { useCallback } from "react";

function usePriceValidator(price)
{
	return useCallback
	(
		() =>
		{
			if (!Number.isFinite(price)) { return false }
			if (price <= 0) { return false }
			return true
		}, [price]
	)
};

export { usePriceValidator };