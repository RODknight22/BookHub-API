import { Schema, model, Document } from 'mongoose';

export interface IUser extends Document {
    usuario: string;
    email: string;
    password: string;
    preferencias?: string[];
}

const userSchema = new Schema<IUser>(
    {
        usuario: { type: String, required: true },
        email: { type: String, required: true },
        password: { type: String, required: true},
        preferencias: [{ type: String}],
    },
    { timestamps: true }
);

export const User = model<IUser>('User', userSchema);