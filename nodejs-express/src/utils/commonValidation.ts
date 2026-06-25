import { z } from 'zod';

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).{8,64}$/;
const passwordMessage = 'Password must be 8‑64 chars with lower, upper, digit, and special character';

export const email = z.string().email();
export const username = z.string().min(1);

export const passwordSchema = z.object({
  value: z.string().regex(passwordRegex, passwordMessage),
  confirm: z.string()
}).refine((p) => p.value === p.confirm {
  message: "Passwords don't match",
  path: ["confirm"],
});
