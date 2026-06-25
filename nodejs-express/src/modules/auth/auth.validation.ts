import { z } from 'zod';
import { email, name, passwordObject } from '../../validation/common';

export const signupSchema = z.object({
  email,
  password: passwordObject,
  name: name.optional(),
});

export type SignupInput = z.infer<typeof signupSchema>;
