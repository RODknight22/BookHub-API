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

interface GoogleBookVolume {
    volumeInfo?: {
        title?: string;
        authors?: string[];
        categories?: string[];
    };
}

interface GoogleBooksResponse {
    items?: GoogleBookVolume[];
}

const fetchBookFromGoogleBooks = async (query: string) => {
    const url = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`;
    const response = await fetch(url);

    if (!response.ok) {
        const err = new Error(`Error al consultar Google Books (${response.status}).`);
        (err as any).statusCode = response.status === 429 ? 502 : 502;
        throw err;
    }

    const data = (await response.json()) as GoogleBooksResponse;
    const info = data.items?.[0]?.volumeInfo;

    if (!info?.title) {
        return null;
    }

    return {
        title: info.title,
        author: info.authors?.[0] ?? 'Autor desconocido',
        genero: info.categories?.[0] ?? 'General',
    };
};

export const importBook = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const userId = (req as any).user?.id || (req as any).user?._id;
        if (!userId) {
            return res.status(401).json({ error: 'Usuario no autenticado.' });
        }

        const titleQuery = typeof req.body?.title === 'string' ? req.body.title.trim() : '';
        if (!titleQuery) {
            return res.status(400).json({ error: 'Debes enviar un "title" válido para importar.' });
        }

        const bookData = await fetchBookFromGoogleBooks(titleQuery);
        if (!bookData) {
            return res.status(404).json({ error: 'No se encontraron libros en Google Books con ese título.' });
        }

        const importedBook = await Book.create({
            title: bookData.title,
            author: bookData.author,
            genero: bookData.genero,
            status: 'pending',
            userId,
        });

        return res.status(201).json(importedBook);
    } catch (error) {
        return next(error);
    }
};