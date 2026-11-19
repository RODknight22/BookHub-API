import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { User } from "../models/User.js";
import jwt from 'jsonwebtoken';

export const signup = async (req: Request, res: Response) => {
    try {
        const { usuario, email, password } = req.body;

        if (!usuario || !email || !password) {
            return res.status(400).json({
                error: "Los campos usuario, email y password son obligatorios.",
            });
        }

        const usuarioExistente = await User.findOne({ email });
        if (usuarioExistente) {
            return res.status(400).json({ error: "El email ya está registrado." });
        }

        const saltRounds = 10;
        const passwordHash = await bcrypt.hash(password, saltRounds);

        const nuevoUsuario = await User.create({
            usuario,
            email,
            password: passwordHash,
        });

        return res.status(201).json({
            id: nuevoUsuario._id,
            usuario: nuevoUsuario.usuario,
            email: nuevoUsuario.email,
        });
    } catch (error) {
        return res
            .status(500)
            .json({ error: "Error interno al registrar el usuario." });
    }
};

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: "Faltan credenciales" });
        }

        const usuarioEncontrado = await User.findOne({ email });

        if (!usuarioEncontrado || !(await bcrypt.compare(password, usuarioEncontrado.password))
        ) {
            return res.status(401).json({ error: "Credenciales incorrectas" });
        }

        const jwtSecret = process.env.JWT_SECRET;
        if (!jwtSecret) {
            throw new Error("JWT_SECRET no está configurada.");
        }

        const token = jwt.sign(
            { id: usuarioEncontrado._id.toString() },
            jwtSecret,
            { expiresIn: "1h" },
        );

        return res
            .status(200)
            .json({
                mensaje: "Inicio de sesion exitoso",
                token,
                usuario: {
                    id: usuarioEncontrado._id,
                    usuario: usuarioEncontrado.usuario,
                    email: usuarioEncontrado.email,
                },
            });
    } catch (error) {
        return res
            .status(500)
            .json({ error: "Error interno al iniciar sesión." });
    }
};

export const profile = async (req: Request, res: Response) => {
    try {
        const { id } = req.query;

        if (!id || typeof id !== "string") {
            return res
                .status(400)
                .json({ error: "El id del usuario es requerido en los query params." });
        }

        const usuarioEncontrado = await User.findById(id);

        if (!usuarioEncontrado) {
            return res.status(404).json({ error: "usuario no encontrado." });
        }

        return res.status(200).json({
            id: usuarioEncontrado._id,
            usuario: usuarioEncontrado.usuario,
            email: usuarioEncontrado.email,
        });
    } catch (error) {
        return res
            .status(500)
            .json({ error: "Error interno al consultar el perfil." });
    }
};
