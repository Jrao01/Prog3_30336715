const { User } = require('../models/users.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const Register = async (req, res) => {
    const { usuarNombreCompleto, correo, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            usuarNombreCompleto,
            correo,
            password: hashedPassword
        });
        res.status(201).json({ message: 'Usuario registrado exitosamente', user: newUser });
    } catch (error) {
        res.status(500).json({ message: 'Error al registrar el usuario', error: error.message });
    } 
}

const Login = async (req, res) => {
    const { correo, password } = req.body;
    try {
        const user = await User.findOne({ where: { correo } });
        if (user && await bcrypt.compare(password, user.password)) {
            const token = jwt.sign({ id: user.id }, 'secretkey', { expiresIn: '1h' });
            res.status(200).json({ message: 'Login exitoso', token });
        } else {
            res.status(401).json({ message: 'Credenciales inválidas' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al iniciar sesión', error: error.message });
    }
}

module.exports = { Register, Login };