import { Router } from 'express';
import { validate } from '../../middleware/validate';
import { signupSchema, loginSchema } from './auth.validation';
import * as authController from './auth.controller';

const router = Router();

router.post('/signup', validate(signupSchema), authController.signup);
router.post('/login', validate(loginSchema), authController.login);

export default router;
