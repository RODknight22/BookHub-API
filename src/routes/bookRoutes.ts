import { Router } from 'express';
import {
    createBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook
} from '../controllers/bookController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { validateSchema } from '../middlewares/validateSchema.js';
import { createBookSchema, updateBookSchema } from '../schemas/bookShema.js';
import { importBook } from '../controllers/bookController.js';
import { getRecommendations } from '../controllers/bookController.js';

const router = Router();

router.use(authMiddleware);

router.post('/import', importBook);
router.get('/recommendations', getRecommendations);

router.post('/', validateSchema(createBookSchema), createBook);
router.get('/', getBooks);
router.get('/:id', getBookById);
router.put('/:id', validateSchema(updateBookSchema), updateBook);
router.delete('/:id', deleteBook);

export default router;