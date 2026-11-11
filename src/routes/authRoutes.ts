import { Router } from 'express';
import { signup, login, profile } from '../controllers/authController.js';

const router = Router();

router.post('/signup', signup); 
router.post('/login', login);
router.get('/profile', profile);

export default router;