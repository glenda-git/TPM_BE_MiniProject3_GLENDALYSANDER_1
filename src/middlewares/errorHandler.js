import multer from 'multer';
const errorHandler = (error, req, res, next) => {
	console.error(error);
	if (error instanceof multer.MulterError) {
		if (error.code === 'LIMIT_FILE_SIZE') {
			return res.status(400).json({
				message: 'Image size must not exceed 5MB',
			});
		}
		return res.status(400).json({
			message: error.message,
		});
	}
	if (error.message === 'Only image files are allowed') {
		return res.status(400).json({
			message: error.message,
		});
	}
	if (error.code === 'P2025') {
		return res.status(404).json({
			message: 'Record not found',
		});
	}
	if (error.code === 'P2002') {
		return res.status(409).json({
			message: 'Duplicate value',
		});
	}
	if (error.code === 'P2003') {
		return res.status(400).json({
			message: 'Invalid foreign key reference',
		});
	}
	res.status(500).json({
		message: 'Internal server error',
	});
};
export default errorHandler;
