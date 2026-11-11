import type { Request, Response } from 'express';
import type { User } from '../models/User.js';

let usuarios: User[] = [];

export const signup = (req: Request, res: Response) => {
    const { usuario, email, password } = req.body;

    if (!usuario || !email || !password) {
        return res.status(400).json({error: 'Los campos usuario, email y password son obligatorios.'});
    }

    const nuevoUsuario: User = {
        id: Date.now().toString(),
        usuario,
        email,
        password
    };

    usuarios.push(nuevoUsuario)
    return res.status(201).json(nuevoUsuario);
};

export const login = (req: Request, res: Response) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({error: 'Faltan credenciales'});
    }

    const usuarioEncontrado = usuarios.find(u => u.email === email && u.password === password);

    if (!usuarioEncontrado) {
        return res.status(401).json({error: 'Credenciales incorrectas'});
    }

    return res.status(200).json({mensaje: 'Inicio de sesion exitoso', usuario: usuarioEncontrado});
};

export const profile = (req: Request, res: Response) => {
    const { id } = req.query;

    if (!id) {
        return res.status(400).json({error: 'El id del usuario es requerido en los query params.'});
    }

    const usuarioEncontrado = usuarios.find(u => u.id == id);

    if (!usuarioEncontrado) {
        return res.status(404).json({error: 'usuario no encontrado.'});
    }

    return res.status(200).json(usuarioEncontrado);
};