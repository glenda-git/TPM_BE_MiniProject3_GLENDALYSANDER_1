import app from './app.js';
import { verifyMailer } from './src/config/mailer.js';
const PORT = 3000;
console.log('Starting Mailtrap connection test...');
verifyMailer();
app.listen(PORT, () => {
	console.log(`CampusFind server running on http://localhost:${PORT}`);
});
