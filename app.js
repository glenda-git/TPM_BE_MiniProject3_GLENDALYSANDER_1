import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import apiRoutes from './src/routes/index.js';
import errorHandler from './src/middlewares/errorHandler.js';
const app = express();
app.use('/uploads', express.static('uploads'));
app.use(cors());
app.use(express.json());
app.use('/api', apiRoutes);
app.get('/', (req, res) => {
	res.json({
		message: 'CampusFind API is running!',
	});
});
app.use(errorHandler);
export default app;
