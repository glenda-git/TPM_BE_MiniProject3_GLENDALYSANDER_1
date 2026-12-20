import prisma from '../utils/prismaClient.js';
export const getCategories = async (req, res, next) => {
	try {
		const categories = await prisma.category.findMany({
			include: {
				_count: {
					select: { items: true },
				},
			},
		});
		res.status(200).json(categories);
	} catch (error) {
		next(error);
	}
};
export const getCategoryById = async (req, res, next) => {
	try {
		const id = Number(req.params.id);
		if (!Number.isInteger(id) || id <= 0) {
			return res.status(400).json({
				message: 'Invalid category ID',
			});
		}
		const category = await prisma.category.findUnique({
			where: { id },
			include: { items: true },
		});
		if (!category) {
			return res.status(404).json({
				message: 'Category not found',
			});
		}
		res.status(200).json(category);
	} catch (error) {
		next(error);
	}
};
export const createCategory = async (req, res, next) => {
	try {
		const { name } = req.body;
		if (!name || typeof name !== 'string' || !name.trim()) {
			return res.status(400).json({
				message: 'Category name is required',
			});
		}
		const category = await prisma.category.create({
			data: { name: name.trim() },
		});
		res.status(201).json({
			message: 'Category created successfully',
			data: category,
		});
	} catch (error) {
		next(error);
	}
};
export const updateCategory = async (req, res, next) => {
	try {
		const id = Number(req.params.id);
		const { name } = req.body;
		if (!Number.isInteger(id) || id <= 0) {
			return res.status(400).json({
				message: 'Invalid category ID',
			});
		}
		if (!name || typeof name !== 'string' || !name.trim()) {
			return res.status(400).json({
				message: 'Category name is required',
			});
		}
		const category = await prisma.category.update({
			where: { id },
			data: { name: name.trim() },
		});
		res.status(200).json({
			message: 'Category updated successfully',
			data: category,
		});
	} catch (error) {
		next(error);
	}
};
export const deleteCategory = async (req, res, next) => {
	try {
		const id = Number(req.params.id);
		if (!Number.isInteger(id) || id <= 0) {
			return res.status(400).json({
				message: 'Invalid category ID',
			});
		}
		await prisma.category.delete({
			where: { id },
		});
		res.status(204).end();
	} catch (error) {
		next(error);
	}
};
