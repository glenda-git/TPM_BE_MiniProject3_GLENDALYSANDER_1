let items = [];
export const getItems = () => {
	return [...items];
};
export const setItems = (newItems) => {
	items = [...newItems];
};
export const getItemById = (id) => {
	return items.find((item) => item.id === Number(id));
};
export const searchItems = (keyword) => {
	const searchKeyword = keyword.toLowerCase();

	return items.filter(
		(item) =>
			item.name.toLowerCase().includes(searchKeyword) ||
			item.location.toLowerCase().includes(searchKeyword) ||
			item.category.name.toLowerCase().includes(searchKeyword) ||
			item.status.toLowerCase().includes(searchKeyword),
	);
};
