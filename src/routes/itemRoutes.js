import express from 'express';
import authMiddleware from '../middlewares/authMiddleware.js';
import upload from '../config/multer.js';
import {
	getItems,
	getItemById,
	createItem,
	updateItem,
	deleteItem,
} from '../controllers/itemController.js';
const router = express.Router();
router.get('/', getItems);
router.get('/:id', getItemById);
router.post('/', authMiddleware, upload.single('image'), createItem);
router.put('/:id', authMiddleware, upload.single('image'), updateItem);
router.delete('/:id', authMiddleware, deleteItem);
export default router;
