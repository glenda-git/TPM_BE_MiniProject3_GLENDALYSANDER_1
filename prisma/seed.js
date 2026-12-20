import prisma from '../src/utils/prismaClient.js';
const seedDatabase = async () => {
	try {
		console.log('Starting database seeding...');
		const categoryNames = [
			'Electronics',
			'Accessories',
			'Documents',
			'Flazz Card',
			'Clothing',
			'Others',
		];
		const categories = {};
		for (const name of categoryNames) {
			const category = await prisma.category.upsert({
				where: { name },
				update: {},
				create: { name },
			});
			categories[name] = category.id;
		}
		console.log('Categories created successfully!');
		const seedUser = await prisma.user.upsert({
			where: {
				email: 'seed@campusfind.com',
			},
			update: {},
			create: {
				email: 'seed@campusfind.com',
				password: 'seedpassword123',
			},
		});
		console.log('Seed user created successfully!');
		await prisma.item.deleteMany();
		const items = [
			{
				name: 'Wireless Mouse',
				location: 'Library',
				email: 'student1@binus.ac.id',
				status: 'LOST',
				description: 'Black wireless mouse',
				categoryId: categories.Electronics,
			},
			{
				name: 'Laptop Charger',
				location: 'Classroom 301',
				email: 'student2@binus.ac.id',
				status: 'FOUND',
				description: '65W laptop charger',
				categoryId: categories.Electronics,
			},
			{
				name: 'USB Flash Drive',
				location: 'Computer Lab',
				email: 'student3@binus.ac.id',
				status: 'LOST',
				description: '32GB silver USB drive',
				categoryId: categories.Electronics,
			},
			{
				name: 'Bluetooth Earbuds',
				location: 'Canteen',
				email: 'student4@binus.ac.id',
				status: 'FOUND',
				description: 'White wireless earbuds',
				categoryId: categories.Electronics,
			},
			{
				name: 'Scientific Calculator',
				location: 'Classroom 205',
				email: 'student5@binus.ac.id',
				status: 'LOST',
				description: 'Casio scientific calculator',
				categoryId: categories.Electronics,
			},
			{
				name: 'Student ID Card',
				location: 'Main Lobby',
				email: 'student6@binus.ac.id',
				status: 'FOUND',
				description: 'BINUS student ID card',
				categoryId: categories.Documents,
			},
			{
				name: 'Notebook',
				location: 'Library',
				email: 'student7@binus.ac.id',
				status: 'LOST',
				description: 'Blue mathematics notebook',
				categoryId: categories.Documents,
			},
			{
				name: 'Printed Assignment',
				location: 'Classroom 402',
				email: 'student8@binus.ac.id',
				status: 'FOUND',
				description: 'Printed programming assignment',
				categoryId: categories.Documents,
			},
			{
				name: 'Driving License',
				location: 'Parking Area',
				email: 'student9@binus.ac.id',
				status: 'LOST',
				description: 'Driving license card',
				categoryId: categories.Documents,
			},
			{
				name: 'Blue Folder',
				location: 'Student Lounge',
				email: 'student10@binus.ac.id',
				status: 'FOUND',
				description: 'Blue document folder',
				categoryId: categories.Documents,
			},
			{
				name: 'Black Backpack',
				location: 'Canteen',
				email: 'student11@binus.ac.id',
				status: 'LOST',
				description: 'Black backpack with two compartments',
				categoryId: categories.Accessories,
			},
			{
				name: 'Water Bottle',
				location: 'Sports Hall',
				email: 'student12@binus.ac.id',
				status: 'FOUND',
				description: 'Stainless steel water bottle',
				categoryId: categories.Accessories,
			},
			{
				name: 'Umbrella',
				location: 'Main Lobby',
				email: 'student13@binus.ac.id',
				status: 'LOST',
				description: 'Foldable black umbrella',
				categoryId: categories.Accessories,
			},
			{
				name: 'Wristwatch',
				location: 'Library',
				email: 'student14@binus.ac.id',
				status: 'FOUND',
				description: 'Silver wristwatch',
				categoryId: categories.Accessories,
			},
			{
				name: 'Glasses Case',
				location: 'Classroom 201',
				email: 'student15@binus.ac.id',
				status: 'LOST',
				description: 'Brown glasses case',
				categoryId: categories.Accessories,
			},
			{
				name: 'Black Hoodie',
				location: 'Student Lounge',
				email: 'student16@binus.ac.id',
				status: 'FOUND',
				description: 'Size M black hoodie',
				categoryId: categories.Clothing,
			},
			{
				name: 'Blue Jacket',
				location: 'Classroom 303',
				email: 'student17@binus.ac.id',
				status: 'LOST',
				description: 'Blue denim jacket',
				categoryId: categories.Clothing,
			},
			{
				name: 'White Sneakers',
				location: 'Sports Hall',
				email: 'student18@binus.ac.id',
				status: 'FOUND',
				description: 'White sneakers',
				categoryId: categories.Clothing,
			},
			{
				name: 'Lunch Box',
				location: 'Canteen',
				email: 'student19@binus.ac.id',
				status: 'LOST',
				description: 'Green lunch box',
				categoryId: categories.Others,
			},
			{
				name: 'Keychain',
				location: 'Parking Area',
				email: 'student20@binus.ac.id',
				status: 'FOUND',
				description: 'Small keychain with three keys',
				categoryId: categories.Others,
			},
		];
		await prisma.item.createMany({
			data: items.map((item) => ({
				...item,
				ownerId: seedUser.id,
			})),
		});
	} catch (error) {
		console.error(error);
		process.exitCode = 1;
	} finally {
		await prisma.$disconnect();
	}
};
seedDatabase();
