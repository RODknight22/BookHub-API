import { Schema, Types, model } from 'mongoose';

export interface IBook {
    title: string;
    author: string;
    genero: string;
    userId: Types.ObjectId;
    status: 'pending' | 'reading' | 'completed';
}

const bookSchema = new Schema<IBook>(
    {
        title: { type: String, required: true },
        author: { type: String, required: true},
        genero: { type: String, required: true},
        userId: { type: Schema.Types.ObjectId, ref: 'User', required: true},
        status: {
            type: String,
            enum: ['pending', 'reading', 'completed'],
            default: 'pending'
        },
    },
    { timestamps: true}
);

export const Book = model<IBook>('Book', bookSchema);