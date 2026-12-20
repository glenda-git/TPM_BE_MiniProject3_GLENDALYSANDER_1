export const renderItems = (items) => {
	const itemList = document.querySelector('#itemList');
	const itemCount = document.querySelector('#itemCount');

	itemList.replaceChildren();

	itemCount.textContent = `Total reports: ${items.length}`;

	items.forEach((item) => {
		const card = document.createElement('div');
		card.className = 'item-card';

		const title = document.createElement('h3');
		title.textContent = item.name;

		const category = document.createElement('p');
		category.textContent = `Category: ${item.category.name}`;

		const location = document.createElement('p');
		location.textContent = `Location: ${item.location}`;

		const email = document.createElement('p');
		email.textContent = `Email: ${item.email}`;

		const status = document.createElement('p');
		status.textContent = `Status: ${item.status}`;

		const description = document.createElement('p');
		description.textContent = `Description: ${item.description || '-'}`;

		const editButton = document.createElement('button');
		editButton.textContent = 'Edit';
		editButton.className = 'edit-btn';
		editButton.dataset.id = item.id;

		const deleteButton = document.createElement('button');
		deleteButton.textContent = 'Delete';
		deleteButton.className = 'delete-btn';
		deleteButton.dataset.id = item.id;

		card.append(
			title,
			category,
			location,
			email,
			status,
			description,
			editButton,
			deleteButton,
		);

		itemList.append(card);
	});
};
