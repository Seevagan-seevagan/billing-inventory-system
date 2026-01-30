const prisma = require('../utils/prisma');

const createCustomer = async (req, res) => {
    try {
        const { name, email, phone, address } = req.body;
        if (!name || !email) {
            return res.status(400).send({ error: 'Name and email are required' });
        }
        const customer = await prisma.customer.create({
            data: { name, email, phone, address }
        });
        res.status(201).send(customer);
    } catch (error) {
        if (error.code === 'P2002') return res.status(400).send({ error: 'Email already exists' });
        res.status(500).send({ error: 'Failed to create customer' });
    }
};

const getCustomers = async (req, res) => {
    try {
        const customers = await prisma.customer.findMany({
            orderBy: { createdAt: 'desc' }
        });
        res.send(customers);
    } catch (error) {
        res.status(500).send({ error: 'Failed to fetch customers' });
    }
};

const getCustomer = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) return res.status(400).send({ error: 'Invalid ID format' });

        const customer = await prisma.customer.findUnique({
            where: { id },
            include: { invoices: true }
        });
        if (!customer) return res.status(404).send({ error: 'Customer not found' });
        res.send(customer);
    } catch (error) {
        res.status(500).send({ error: 'Failed to fetch customer' });
    }
};

const updateCustomer = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) return res.status(400).send({ error: 'Invalid ID format' });

        const { name, email, phone, address } = req.body;
        const customer = await prisma.customer.update({
            where: { id },
            data: { name, email, phone, address }
        });
        res.send(customer);
    } catch (error) {
        if (error.code === 'P2025') return res.status(404).send({ error: 'Customer not found' });
        if (error.code === 'P2002') return res.status(400).send({ error: 'Email already exists' });
        res.status(500).send({ error: 'Failed to update customer' });
    }
};

const deleteCustomer = async (req, res) => {
    try {
        const id = parseInt(req.params.id);
        if (isNaN(id)) return res.status(400).send({ error: 'Invalid ID format' });

        await prisma.customer.delete({ where: { id } });
        res.send({ message: 'Customer deleted' });
    } catch (error) {
        if (error.code === 'P2025') return res.status(404).send({ error: 'Customer not found' });
        res.status(500).send({ error: 'Failed to delete customer' });
    }
};

module.exports = { createCustomer, getCustomers, getCustomer, updateCustomer, deleteCustomer };
