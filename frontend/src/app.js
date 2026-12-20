import { getItems, setItems, getItemById, searchItems } from './data/state.js';

import { validateItem, cleanText } from './utils/helpers.js';
import { renderItems } from './ui/render.js';

const API_URL = 'http://localhost:3000/api';

const form = document.querySelector('#itemForm');
const itemId = document.querySelector('#itemId');
const itemName = document.querySelector('#itemName');
const category = document.querySelector('#category');
const location = document.querySelector('#location');
const email = document.querySelector('#email');
const status = document.querySelector('#status');
const description = document.querySelector('#description');
const searchInput = document.querySelector('#searchInput');
const errorMessage = document.querySelector('#errorMessage');
const loadingMessage = document.querySelector('#loadingMessage');
const submitButton = document.querySelector('#submitButton');
const loadCategories = async () => {
	try {
		const response = await fetch(`${API_URL}/categories`);

		if (!response.ok) {
			throw new Error('Failed to load categories');
		}

		const categories = await response.json();

		category.replaceChildren();

		const defaultOption = document.createElement('option');
		defaultOption.value = '';
		defaultOption.disabled = true;
		defaultOption.selected = true;
		defaultOption.textContent = 'Choose Category';
		category.append(defaultOption);

		categories.forEach((item) => {
			const option = document.createElement('option');
			option.value = item.id;
			option.textContent = item.name;
			category.append(option);
		});
	} catch (error) {
		errorMessage.textContent = error.message;
	}
};
const loadItems = async () => {
	try {
		loadingMessage.textContent = 'Loading data...';
		errorMessage.textContent = '';

		const response = await fetch(`${API_URL}/items`);

		if (!response.ok) {
			throw new Error('Failed to load items');
		}

		const data = await response.json();

		setItems(data);
		renderItems(data);
	} catch (error) {
		errorMessage.textContent = error.message;
	} finally {
		loadingMessage.textContent = '';
	}
};
const resetForm = () => {
	form.reset();
	itemId.value = '';
	submitButton.textContent = 'Add Report';
	errorMessage.textContent = '';
};
const getFormData = () => {
	return {
		name: cleanText(itemName.value),
		categoryId: Number(category.value),
		location: cleanText(location.value),
		email: cleanText(email.value),
		status: status.value,
		description: cleanText(description.value),
	};
};
form.addEventListener('submit', async (event) => {
	event.preventDefault();

	const formData = getFormData();
	const error = validateItem(formData);

	if (error) {
		errorMessage.textContent = error;
		return;
	}

	try {
		submitButton.disabled = true;
		loadingMessage.textContent = 'Saving data...';
		errorMessage.textContent = '';

		const id = Number(itemId.value);

		const url = id ? `${API_URL}/items/${id}` : `${API_URL}/items`;

		const method = id ? 'PUT' : 'POST';

		const response = await fetch(url, {
			method,
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(formData),
		});

		const result = await response.json();

		if (!response.ok) {
			throw new Error(result.message || 'Failed to save item');
		}

		resetForm();
		await loadItems();
	} catch (error) {
		errorMessage.textContent = error.message;
	} finally {
		submitButton.disabled = false;
		loadingMessage.textContent = '';
	}
});
document.querySelector('#itemList').addEventListener('click', async (event) => {
	const id = Number(event.target.dataset.id);

	if (event.target.classList.contains('edit-btn')) {
		const item = getItemById(id);

		if (!item) return;

		itemId.value = item.id;
		itemName.value = item.name;
		category.value = String(item.categoryId);
		location.value = item.location;
		email.value = item.email;
		status.value = item.status;
		description.value = item.description || '';

		submitButton.textContent = 'Update Report';
		errorMessage.textContent = '';

		window.scrollTo({
			top: 0,
			behavior: 'smooth',
		});
	}

	if (event.target.classList.contains('delete-btn')) {
		const confirmed = confirm(
			'Are you sure you want to delete this report?',
		);

		if (!confirmed) return;

		try {
			loadingMessage.textContent = 'Deleting data...';
			errorMessage.textContent = '';

			const response = await fetch(`${API_URL}/items/${id}`, {
				method: 'DELETE',
			});

			if (!response.ok) {
				const result = await response.json();
				throw new Error(result.message || 'Failed to delete item');
			}

			resetForm();
			await loadItems();
		} catch (error) {
			errorMessage.textContent = error.message;
		} finally {
			loadingMessage.textContent = '';
		}
	}
});
searchInput.addEventListener('input', () => {
	const keyword = searchInput.value.trim();
	const filteredItems = searchItems(keyword);

	renderItems(filteredItems);
});

// Initialize application
const init = async () => {
	await loadCategories();
	await loadItems();
};

init();
