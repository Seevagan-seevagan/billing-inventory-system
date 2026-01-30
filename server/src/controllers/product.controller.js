const prisma = require('../utils/prisma');

const createProduct = async (req, res) => {
    try {
        const { name, description, price, stock } = req.body;
        const product = await prisma.product.create({
            data: { name, description, price, stock }
        });
        res.status(201).send(product);
    } catch (error) {
        res.status(400).send(error);
    }
};

const getProducts = async (req, res) => {
    try {
        const products = await prisma.product.findMany();
        res.send(products);
    } catch (error) {
        res.status(500).send({ error: 'Failed to fetch products' });
    }
};

const getProduct = async (req, res) => {
    try {
        const product = await prisma.product.findUnique({ where: { id: parseInt(req.params.id) } });
        if (!product) return res.status(404).send({ error: 'Product not found' });
        res.send(product);
    } catch (error) {
        res.status(500).send({ error: 'Failed to fetch product' });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { name, description, price, stock } = req.body;
        const product = await prisma.product.update({
            where: { id: parseInt(req.params.id) },
            data: { name, description, price, stock }
        });
        res.send(product);
    } catch (error) {
        res.status(400).send({ error: 'Failed to update product' });
    }
};

const deleteProduct = async (req, res) => {
    try {
        await prisma.product.delete({ where: { id: parseInt(req.params.id) } });
        res.send({ message: 'Product deleted' });
    } catch (error) {
        res.status(500).send({ error: 'Failed to delete product' });
    }
};

module.exports = { createProduct, getProducts, getProduct, updateProduct, deleteProduct };
