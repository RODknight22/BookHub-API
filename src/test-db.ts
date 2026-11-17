import 'dotenv/config';
import mongoose, { Schema, model } from 'mongoose';
import { connectDB } from './config/db.js';

export interface Producto {
    user: string;
    price: number;
    preferen?: string;
}

const productoSchema = new Schema<Producto>({
    user: { type: String, required: true },
    price: { type: Number, required: true },
    preferen: { type: String }
});

const ProductoModel = model<Producto>('Producto', productoSchema);

const probarDB = async () => {
    try {
        await connectDB();

        const nuevoProducto = await ProductoModel.create({
            user: 'Rodrigo',
            price: 200,
            preferen: 'Tecnología'
        });
        console.log('Producto guardado:', nuevoProducto);

        const listaProductos = await ProductoModel.find();
        console.log('Productos en la base de datos:', listaProductos);

    } catch (error) {
        console.error('Error durante la prueba:', error);
    } finally {

        await mongoose.connection.close();
        console.log('Conexión cerrada.');
    }
};

probarDB();