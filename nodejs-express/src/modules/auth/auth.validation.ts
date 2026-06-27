import { z } from 'zod';
import { email, username, passwordSchema } from '../../utils/commonValidation';

export const signupSchema = z.object({
  email,
  username,
  password: passwordSchema
});

export type SignupInput = z.infer<typeof signupSchema>;
