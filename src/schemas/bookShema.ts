import { z } from 'zod';

export const createBookSchema = z.object({
    title: z
        .string({ message: 'El título es obligatorio y debe ser texto.' })
        .trim()
        .min(2, 'El título debe tener al menos 2 caracteres.'),
    author: z
        .string({ message: 'El autor es obligatorio y debe ser texto.' })
        .trim()
        .min(2, 'El autor debe tener al menos 2 caracteres.'),
    genero: z
        .string({ message: 'El género es obligatorio y debe ser texto.' })
        .trim()
        .min(2, 'El género debe tener al menos 2 caracteres.'),
    status: z
        .enum(['pending', 'reading', 'completed'], {
            message: "El estado debe ser 'pending', 'reading' o 'completed'."
        })
        .optional()
});

export const updateBookSchema = createBookSchema.partial();