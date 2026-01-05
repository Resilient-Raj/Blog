const User = require('../users/user.model');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const register = async (userBody) => {
    if (await User.findOne({ email: userBody.email })) {
        throw new Error('Email already taken');
    }
    if (await User.findOne({ username: userBody.username })) {
        throw new Error('Username already taken');
    }
    const user = new User(userBody);
    await user.save();
    return user;
};

const login = async (email, password) => {
    const user = await User.findOne({ email });
    if (!user || !(await user.comparePassword(password))) {
        throw new Error('Incorrect email or password');
    }
    return user;
};

const generateToken = (userId) => {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: '1d',
    });
};

module.exports = {
    register,
    login,
    generateToken,
};
