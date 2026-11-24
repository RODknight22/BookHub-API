import type { Response, Request, NextFunction } from 'express';
import { Book } from '../models/Book.js'

export const createBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Usuario no autenticado.' });
        }
        const { title, author, genero, status } = req.body;

        const newBook = await Book.create({
            title,
            author,
            genero,
            status,
            userId
        });

        return res.status(201).json(newBook);
    } catch (error) {
        return next(error);
    }
};

export const getBooks = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Usuario no autenticado.' });
        }
        const books = await Book.find({ userId });

        return res.status(200).json(books)
    } catch (error) {
        return next(error);
    }
};

export const getBookById = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Usuario no autenticado.' });
        }
        const book = await Book.findOne({ _id: req.params.id, userId });

        if (!book) {
            return res.status(404).json({ error: 'Libro no encontrado.' });
        }

        return res.status(200).json(book);
    } catch (error) {
        return next(error);
    }
};

export const updateBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Usuario no autenticado.' });
        }
        const { title, author, genero, status } = req.body;

        const updateBook = await Book.findOneAndUpdate(
            { _id: req.params.id, userId },
            { title, author, genero, status },
            { new: true, runValidators: true }
        );

        if (!updateBook) {
            return res.status(404).json({ error: 'Libro no encontrado.' });
        }

        return res.status(200).json(updateBook);
    } catch (error) {
        return next(error);
    }
};

export const deleteBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({ error: 'Usuario no autenticado.' });
        }
        const deleteBook = await Book.findOneAndDelete({ _id: req.params.id, userId });

        if (!deleteBook) {
            return res.status(404).json({ error: 'Libro no encontrado.' });
        }

        return res.status(200).json({ message: 'Libro eliminado correctamente.' });
    } catch (error) {
        return next(error);
    }
};