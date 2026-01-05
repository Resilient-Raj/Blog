const authService = require('./auth.service');

const register = async (req, res) => {
    try {
        const user = await authService.register(req.body);
        const token = authService.generateToken(user.id);
        res.status(201).send({ user, token });
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await authService.login(email, password);
        const token = authService.generateToken(user.id);
        res.send({ user, token });
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
};

module.exports = {
    register,
    login,
};
