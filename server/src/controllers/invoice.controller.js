const prisma = require('../utils/prisma');

const createInvoice = async (req, res) => {
    try {
        const { customerId, items } = req.body; // items: [{ productId, quantity }]

        if (!items || items.length === 0) {
            return res.status(400).send({ error: 'Invoice must have at least one item' });
        }

        const customer = await prisma.customer.findUnique({ where: { id: customerId } });
        if (!customer) return res.status(404).send({ error: 'Customer not found' });

        let totalAmount = 0;
        const invoiceItemsData = [];

        // Transaction to ensure atomicity
        const result = await prisma.$transaction(async (prisma) => {
            for (const item of items) {
                const product = await prisma.product.findUnique({ where: { id: item.productId } });

                if (!product) throw new Error(`Product ID ${item.productId} not found`);
                if (product.stock < item.quantity) throw new Error(`Insufficient stock for product ${product.name}`);

                const itemTotal = Number(product.price) * item.quantity;
                totalAmount += itemTotal;

                invoiceItemsData.push({
                    productId: item.productId,
                    quantity: item.quantity,
                    price: product.price
                });

                // Decrement stock
                await prisma.product.update({
                    where: { id: item.productId },
                    data: { stock: { decrement: item.quantity } }
                });
            }

            const invoice = await prisma.invoice.create({
                data: {
                    customerId,
                    totalAmount,
                    status: 'PENDING',
                    items: {
                        create: invoiceItemsData
                    }
                },
                include: { items: true }
            });

            return invoice;
        });

        res.status(201).send(result);
    } catch (error) {
        console.error(error);
        res.status(400).send({ error: error.message || 'Invoice creation failed' });
    }
};

const getInvoices = async (req, res) => {
    try {
        const invoices = await prisma.invoice.findMany({
            include: { customer: true, items: true },
            orderBy: { createdAt: 'desc' }
        });
        res.send(invoices);
    } catch (error) {
        res.status(500).send({ error: 'Failed to fetch invoices' });
    }
};

const getInvoice = async (req, res) => {
    try {
        const invoice = await prisma.invoice.findUnique({
            where: { id: parseInt(req.params.id) },
            include: { customer: true, items: { include: { product: true } } }
        });
        if (!invoice) return res.status(404).send({ error: 'Invoice not found' });
        res.send(invoice);
    } catch (error) {
        res.status(500).send({ error: 'Failed to fetch invoice' });
    }
};

module.exports = { createInvoice, getInvoices, getInvoice };
