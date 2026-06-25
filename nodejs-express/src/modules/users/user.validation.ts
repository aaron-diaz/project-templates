import { z } from 'zod';
import { email, username, passwordSchema } from '../../utils/commonValidation';

export const updateUserSchema = z.object({
  email: email.optional(),
  username: username.optional(),
  password: passwordSchema.optional(),
});

export type UpdateUserInput = z.infer<typeof updateUserSchema>;
