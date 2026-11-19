import type { Request, Response } from "express";
import bcrypt from "bcrypt";
import { User } from "../models/User.js";

export const signup = async (req: Request, res: Response) => {
  try {
    const { usuario, email, password } = req.body;

    if (!usuario || !email || !password) {
      return res
        .status(400)
        .json({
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

export const login = (req: Request, res: Response) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Faltan credenciales" });
  }

  const usuarioEncontrado = usuarios.find(
    (u) => u.email === email && u.password === password,
  );

  if (!usuarioEncontrado) {
    return res.status(401).json({ error: "Credenciales incorrectas" });
  }

  return res
    .status(200)
    .json({ mensaje: "Inicio de sesion exitoso", usuario: usuarioEncontrado });
};

export const profile = (req: Request, res: Response) => {
  const { id } = req.query;

  if (!id) {
    return res
      .status(400)
      .json({ error: "El id del usuario es requerido en los query params." });
  }

  const usuarioEncontrado = usuarios.find((u) => u.id == id);

  if (!usuarioEncontrado) {
    return res.status(404).json({ error: "usuario no encontrado." });
  }

  return res.status(200).json(usuarioEncontrado);
};
