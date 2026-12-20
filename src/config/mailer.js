import nodemailer from 'nodemailer';
const transporter = nodemailer.createTransport({
	host: process.env.MAILTRAP_HOST,
	port: Number(process.env.MAILTRAP_PORT),
	auth: {
		user: process.env.MAILTRAP_USER,
		pass: process.env.MAILTRAP_PASS,
	},
});
export const sendWelcomeEmail = async (email) => {
	return transporter.sendMail({
		from: process.env.EMAIL_FROM,
		to: email,
		subject: 'Welcome to CampusFind!',
		text: 'Welcome to CampusFind! Your account has been successfully registered.',
		html: `
            <h2>Welcome to CampusFind!</h2>
            <p>Your account has been successfully registered.</p>
            <p>Thank you for joining CampusFind.</p>
        `,
	});
};
export const verifyMailer = async () => {
	try {
		await transporter.verify();
		console.log('Mailtrap SMTP connection successful');
	} catch (error) {
		console.error('Mailtrap SMTP connection failed:', error.message);
	}
};
export default transporter;
