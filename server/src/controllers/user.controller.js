const prisma = require('../utils/prisma');
const bcrypt = require('bcryptjs');

const createUser = async (req, res) => {
    try {
        const { email, password, name, role } = req.body;
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) return res.status(400).send({ error: 'Email already in use' });

        const hashedPassword = await bcrypt.hash(password, 8);
        const user = await prisma.user.create({
            data: { email, password: hashedPassword, name, role }
        });

        // safe response
        const { password: _, ...userWithoutPassword } = user;
        res.status(201).send(userWithoutPassword);
    } catch (error) {
        res.status(400).send({ error: 'Failed to create user' });
    }
};

const getUsers = async (req, res) => {
    try {
        const users = await prisma.user.findMany({
            select: { id: true, email: true, name: true, role: true, createdAt: true }
        });
        res.send(users);
    } catch (error) {
        res.status(500).send({ error: 'Failed to fetch users' });
    }
};

const getUser = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({
            where: { id: parseInt(req.params.id) },
            select: { id: true, email: true, name: true, role: true, createdAt: true }
        });
        if (!user) return res.status(404).send({ error: 'User not found' });
        res.send(user);
    } catch (error) {
        res.status(500).send({ error: 'Failed to fetch user' });
    }
};

const updateUser = async (req, res) => {
    try {
        const { name, email, role, password } = req.body;
        const data = { name, email, role };

        if (password) {
            data.password = await bcrypt.hash(password, 8);
        }

        const user = await prisma.user.update({
            where: { id: parseInt(req.params.id) },
            data
        });

        const { password: _, ...userWithoutPassword } = user;
        res.send(userWithoutPassword);
    } catch (error) {
        res.status(400).send({ error: 'Failed to update user' });
    }
};

const deleteUser = async (req, res) => {
    try {
        await prisma.user.delete({ where: { id: parseInt(req.params.id) } });
        res.send({ message: 'User deleted' });
    } catch (error) {
        res.status(500).send({ error: 'Failed to delete user' });
    }
};

module.exports = { createUser, getUsers, getUser, updateUser, deleteUser };
