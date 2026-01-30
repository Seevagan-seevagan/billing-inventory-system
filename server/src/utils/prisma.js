const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient({
    log: ["query", "info", "warn", "error"], // optional: helpful for debugging
});

module.exports = prisma;
