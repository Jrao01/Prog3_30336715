const { User } = require('../models/users.js');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

/* randy pilla aqui, segun las indicaciones del profe debe haber un endpoint de users post, lo tome para crea el usuario
pero debe habre un auth/register para registrar usuarios,
qlq con eso, igual revisa el otro en authControllers.js  

const PostUsers = async (req, res) => {
    const { usuarNombreCompleto, correo, password } = req.body;
    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            usuarNombreCompleto,
            correo,
            password: hashedPassword
        });
        res.status(201).json({ message: 'Usuario creado exitosamente', user: newUser });
    } catch (error) {
        res.status(500).json({ message: 'Error al crear el usuario', error: error.message });
    }
}
*/
const GetUsers = async (req, res) => {
    try {
        const users = await User.findAll();
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener los usuarios', error: error.message });
    } 
}

const GetUsers2 = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await User.findByPk(id);
        if (user) {
            res.status(200).json(user);
        } else {
            res.status(404).json({ message: 'Usuario no encontrado' });
        }   
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener el usuario', error: error.message });
    }
}

const PutUsers = async (req, res) => {
    const { id } = req.params;
    const { usuarNombreCompleto, correo, password } = req.body;

    try {
        const user = await User.findByPk(id); 
        if (user) {
            const hashedPassword = await bcrypt.hash(password, 10);
            await user.update({
                usuarNombreCompleto,
                correo,
                password: hashedPassword
            });
            res.status(200).json({ message: 'Usuario actualizado exitosamente', user });
        } else {
            res.status(404).json({ message: 'Usuario no encontrado' });
        }         
}catch (error) {
        res.status(500).json({ message: 'Error al actualizar el usuario', error: error.message });
    }
}

const DeleteUsers = async (req, res) => {
    const { id } = req.params; 
    try {
        const user = await User.findByPk(id);
        if (user) {
            await user.destroy();
            res.status(200).json({ message: 'Usuario eliminado exitosamente' });
        } else {
            res.status(404).json({ message: 'Usuario no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar el usuario', error: error.message });
    }
}

module.exports = { PostUsers, GetUsers, GetUsers2, PutUsers, DeleteUsers }