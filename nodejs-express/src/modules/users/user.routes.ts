import { Router } from 'express';
import * as userController from './user.controller';
import { validate } from '../../middleware/validate';      // optional
import { createUserSchema, updateUserSchema } from './user.validation';

const router = Router();

router
  .route('/')
  .get(userController.getUsers)
  .post(validate(createUserSchema), userController.createUser);   // with validation

router
  .route('/:id')
  .get(userController.getUserById)
  .patch(validate(updateUserSchema), userController.updateUser)
  .delete(userController.deleteUser);

export default router;
