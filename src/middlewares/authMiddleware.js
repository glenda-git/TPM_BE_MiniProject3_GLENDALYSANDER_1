import jwt from 'jsonwebtoken';
const authMiddleware = (req, res, next) => {
	const authHeader = req.headers.authorization;
	if (!authHeader) {
		return res.status(401).json({
			message: 'Authorization token is required',
		});
	}
	const [scheme, token] = authHeader.split(' ');
	if (scheme !== 'Bearer' || !token) {
		return res.status(401).json({
			message: 'Authorization header must use Bearer token',
		});
	}
	try {
		const decoded = jwt.verify(token, process.env.JWT_SECRET);
		req.user = {
			id: decoded.id,
			email: decoded.email,
		};
		next();
	} catch (error) {
		if (error.name === 'TokenExpiredError') {
			return res.status(401).json({
				message: 'Token expired',
			});
		}
		return res.status(401).json({
			message: 'Invalid token',
		});
	}
};
export default authMiddleware;
