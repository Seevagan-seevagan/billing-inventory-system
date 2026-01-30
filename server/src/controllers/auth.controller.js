const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const prisma = require('../utils/prisma');

const register = async (req, res) => {
    try {
        const { email, password, name, role } = req.body;

        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) {
            return res.status(400).send({ error: 'Email already in use' });
        }

        const hashedPassword = await bcrypt.hash(password, 8);

        const user = await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
                role: role || 'USER' // Default to USER if not specified, though schema handles default
            }
        });

        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET);

        // Don't modify the user object directly for response by deleting property as it might be immutable or affect other things, just send safe data
        const userResponse = { id: user.id, email: user.email, name: user.name, role: user.role, createdAt: user.createdAt };

        res.status(201).send({ user: userResponse, token });
    } catch (error) {
        console.error("Registration Error Details:", error);
        res.status(400).send({ error: 'Registration failed', details: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await prisma.user.findUnique({ where: { email } });

        if (!user || !await bcrypt.compare(password, user.password)) {
            return res.status(400).send({ error: 'Invalid login credentials' });
        }

        const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET);
        const userResponse = { id: user.id, email: user.email, name: user.name, role: user.role, createdAt: user.createdAt };

        res.status(200).send({ user: userResponse, token });
    } catch (error) {
        console.error(error);
        res.status(500).send({ error: 'Login failed' });
    }
};

const me = async (req, res) => {
    try {
        const user = await prisma.user.findUnique({ where: { id: req.user.id } });
        if (!user) {
            return res.status(404).send({ error: 'User not found' });
        }
        const userResponse = { id: user.id, email: user.email, name: user.name, role: user.role, createdAt: user.createdAt };
        res.send(userResponse);
    } catch (e) {
        res.status(500).send();
    }
}

module.exports = { register, login, me };
