const express = require('express');
const router = express.Router();
const prisma = require('../lib/prisma');

router.get('/', async (req, res) => {
	try {
		const users = await prisma.user.findMany({
			orderBy: {createdAt: 'desc'}
		});

		res.json({count: users.length, data: users});
	} catch(error) {
		console.error('Error:', error);
		res.status(500).json({error: 'Failed to fetch users'});
	}
});

router.get('/:id', async (req, res) => {
	try {
		userId = parseInt(req.params.id);
		if (isNaN(userId)) {
			return res.status(400).json({error: 'Invalid user ID'});
		}

		const user = await prisma.user.findUnique({
			where: {id: userId}
		});
		if (!user) {
			return res.status(404).json({error: 'User not found'});
		}

		res.json(user);
	} catch(error) {
		res.status(500).json({error: 'Failed to fetch user'});
	}
});

router.post('/', async (req, res) => {
	try {
		const {email, name} = req.body;
		if (!email || !name) {
			return res.status(400).json({error: 'Email and name are required'});
		}

		const user = await prisma.user.create({
			data: {
				email,
				name
			}
		});

		res.status(201).json(user);
	} catch(error) {
		if (error.code === 'P2002') {
			return res.status(409).json({error: 'Email already exists'});
		}
		res.status(500).json({error: 'Failed to create user'});
	}
});


















