import prisma from '../utils/prismaClient.js';
import { unlink } from 'fs/promises';
import { join } from 'path';
const removeUploadedFile = async (file) => {
	if (file) {
		try {
			await unlink(file.path);
		} catch (error) {
			console.error('Failed to remove uploaded file:', error.message);
		}
	}
};
const removeOldImage = async (filename) => {
	if (!filename) return;
	try {
		await unlink(join(process.cwd(), 'uploads', filename));
	} catch (error) {
		console.error('Failed to remove old image:', error.message);
	}
};
export const getItems = async (req, res, next) => {
	try {
		const items = await prisma.item.findMany({
			include: {
				category: true,
			},
		});

		res.status(200).json(items);
	} catch (error) {
		next(error);
	}
};
export const getItemById = async (req, res, next) => {
	try {
		const id = Number(req.params.id);
		if (!Number.isInteger(id) || id <= 0) {
			return res.status(400).json({
				message: 'Invalid item ID',
			});
		}
		const item = await prisma.item.findUnique({
			where: { id },
			include: {
				category: true,
			},
		});
		if (!item) {
			return res.status(404).json({
				message: 'Item not found',
			});
		}
		res.status(200).json(item);
	} catch (error) {
		next(error);
	}
};
export const createItem = async (req, res, next) => {
	try {
		const { name, location, email, status, description, categoryId } =
			req.body;
		if (
			typeof name !== 'string' ||
			!name.trim() ||
			typeof location !== 'string' ||
			!location.trim() ||
			typeof email !== 'string' ||
			!email.trim() ||
			!['LOST', 'FOUND'].includes(status) ||
			!Number.isInteger(Number(categoryId)) ||
			Number(categoryId) <= 0
		) {
			await removeUploadedFile(req.file);

			return res.status(400).json({
				message: 'Invalid or incomplete item data',
			});
		}
		const item = await prisma.item.create({
			data: {
				name: name.trim(),
				location: location.trim(),
				email: email.trim(),
				status,
				description:
					typeof description === 'string' && description.trim()
						? description.trim()
						: null,
				categoryId: Number(categoryId),
				ownerId: req.user.id,
				image: req.file ? req.file.filename : null,
			},
			include: {
				category: true,
			},
		});
		res.status(201).json({
			message: 'Item created successfully',
			data: item,
		});
	} catch (error) {
		await removeUploadedFile(req.file);
		next(error);
	}
};

export const updateItem = async (req, res, next) => {
	try {
		const id = Number(req.params.id);
		if (!Number.isInteger(id) || id <= 0) {
			await removeUploadedFile(req.file);
			return res.status(400).json({
				message: 'Invalid item ID',
			});
		}
		const item = await prisma.item.findUnique({
			where: { id },
		});
		if (!item) {
			await removeUploadedFile(req.file);
			return res.status(404).json({
				message: 'Item not found',
			});
		}
		if (item.ownerId !== req.user.id) {
			await removeUploadedFile(req.file);
			return res.status(403).json({
				message: 'You are not allowed to update this item',
			});
		}
		const { name, location, email, status, description, categoryId } =
			req.body;

		if (
			typeof name !== 'string' ||
			!name.trim() ||
			typeof location !== 'string' ||
			!location.trim() ||
			typeof email !== 'string' ||
			!email.trim() ||
			!['LOST', 'FOUND'].includes(status) ||
			!Number.isInteger(Number(categoryId)) ||
			Number(categoryId) <= 0
		) {
			await removeUploadedFile(req.file);
			return res.status(400).json({
				message: 'Invalid or incomplete item data',
			});
		}
		const updatedItem = await prisma.item.update({
			where: { id },
			data: {
				name: name.trim(),
				location: location.trim(),
				email: email.trim(),
				status,
				description:
					typeof description === 'string' && description.trim()
						? description.trim()
						: null,
				categoryId: Number(categoryId),
				image: req.file ? req.file.filename : item.image,
			},
			include: {
				category: true,
			},
		});
		if (req.file && item.image) {
			await removeOldImage(item.image);
		}
		res.status(200).json({
			message: 'Item updated successfully',
			data: updatedItem,
		});
	} catch (error) {
		await removeUploadedFile(req.file);
		next(error);
	}
};

export const deleteItem = async (req, res, next) => {
	try {
		const id = Number(req.params.id);
		if (!Number.isInteger(id) || id <= 0) {
			return res.status(400).json({
				message: 'Invalid item ID',
			});
		}
		const item = await prisma.item.findUnique({
			where: { id },
		});
		if (!item) {
			return res.status(404).json({
				message: 'Item not found',
			});
		}
		if (item.ownerId !== req.user.id) {
			return res.status(403).json({
				message: 'You are not allowed to delete this item',
			});
		}
		await prisma.item.delete({
			where: { id },
		});
		if (item.image) {
			await removeOldImage(item.image);
		}
		res.status(204).end();
	} catch (error) {
		next(error);
	}
};
