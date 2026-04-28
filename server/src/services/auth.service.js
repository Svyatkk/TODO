


const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../prisma');
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key';

exports.register = async ({ email, password, name }) => {
    if (!email || !password) {
        const err = new Error('Email та пароль обов\'язкові');
        err.status = 400;
        throw err;
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
        const err = new Error('Користувач вже існує');
        err.status = 409; throw err;
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
        data: {
            email,
            password: hashedPassword,
            name
        },
    });

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
    return {
        token,
        user:
        {
            id: user.id, email: user.email,
            name: user.name
        }
    };
};


exports.login = async ({ email, password }) => {
    console.log('Login attempt for email:', email);
    if (!email || !password) {
        const err = new Error('Email та пароль обов\'язкові');
        err.status = 400;
        throw err;
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
        const err = new Error('Невірний email або пароль');
        err.status = 401;
        throw err;
    }


    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '7d' });
    return {
        token,
        user: {
            id: user.id,
            email: user.email,
            name: user.name
        }
    };
};


exports.getMe = async (userId) => {
    const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            email: true,
            name: true
        },
    });
    if (!user) { const err = new Error('Не знайдено'); err.status = 404; throw err; }
    return user;
};

