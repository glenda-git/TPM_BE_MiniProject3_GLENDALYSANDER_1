import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import prisma from '../utils/prismaClient.js';
import { sendWelcomeEmail } from '../config/mailer.js';
export const register = async (req, res, next) => {
	try {
		const { email, password } = req.body;
		if (!email || !password) {
			return res.status(400).json({
				message: 'Email and password are required',
			});
		}
		if (password.length < 8) {
			return res.status(400).json({
				message: 'Password must be at least 8 characters',
			});
		}
		const existingUser = await prisma.user.findUnique({
			where: { email },
		});
		if (existingUser) {
			return res.status(409).json({
				message: 'Email is already registered',
			});
		}
		const hashedPassword = await bcrypt.hash(password, 12);
		const user = await prisma.user.create({
			data: {
				email,
				password: hashedPassword,
			},
			select: {
				id: true,
				email: true,
				createdAt: true,
			},
		});
		try {
			await sendWelcomeEmail(user.email);
			console.log('Welcome email sent successfully');
		} catch (emailError) {
			console.error('Failed to send welcome email:', emailError.message);
		}
		return res.status(201).json({
			message: 'Registration successful',
			user,
		});
	} catch (error) {
		next(error);
	}
};

export const login = async (req, res, next) => {
	try {
		const { email, password } = req.body;
		if (!email || !password) {
			return res.status(400).json({
				message: 'Email and password are required',
			});
		}
		const user = await prisma.user.findUnique({
			where: { email },
		});
		if (!user) {
			return res.status(401).json({
				message: 'Invalid email or password',
			});
		}
		const isPasswordValid = await bcrypt.compare(password, user.password);
		if (!isPasswordValid) {
			return res.status(401).json({
				message: 'Invalid email or password',
			});
		}
		const token = jwt.sign(
			{ id: user.id, email: user.email },
			process.env.JWT_SECRET,
			{ expiresIn: process.env.JWT_EXPIRES_IN || '1d' },
		);
		return res.status(200).json({
			message: 'Login successful',
			token,
			user: {
				id: user.id,
				email: user.email,
			},
		});
	} catch (error) {
		next(error);
	}
};
