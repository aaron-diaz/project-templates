import { Router } from 'express';
import * as userController from './user.controller';
import { validate } from '../../middleware/validate';
import { updateUserSchema } from './user.validation';
import { signupSchema } from "./../auth/auth.validation";

const router = Router();

router
  .route('/')
  .get(userController.getUsers)
  .post(validate(signupSchema), userController.createUser);

router
  .route('/:id')
  .get(userController.getUserById)
  .patch(validate(updateUserSchema), userController.updateUser)
  .delete(userController.deleteUser);

export default router;
