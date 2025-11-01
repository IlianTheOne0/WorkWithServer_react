import { useCallback } from "react";

function useValidator(items)
{
	return useCallback
	(
		() =>
		{
			if (!Array.isArray(items) || items.length === 0) { return false; }
			return true;
		}
		, [items]
	)
}

export default useValidator;