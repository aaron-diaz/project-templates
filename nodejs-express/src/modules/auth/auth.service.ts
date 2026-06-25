import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { prisma } from '../../config/database';
import { config } from '../../config';
import { AppError } from '../../middleware/errorHandler';
import type { SignupInput } from './auth.validation';
import type { UpdateUserInput } from "./../users/user.validation";

const generateToken = (userId: number) => {
  return jwt.sign({ userId }, config.jwtSecret, { expiresIn: '7d' });
};

export const signup = async (data: SignupInput) => {
  const existing = await prisma.user.findUnique({ where: { email: data.email } });
  if (existing) {
    throw new AppError('Email already registered', 409);
  }

  const hashedPassword = await bcrypt.hash(data.password, 12);
  const user = await prisma.user.create({
    data: {
      email: data.email,
      password: hashedPassword,
      name: data.name,
    },
    select: { id: true, email: true, name: true, createdAt: true },
  });

  const token = generateToken(user.id);
  return { user, token };
};

export const login = async (data: UpdateUserInput) => {
  const user = await prisma.user.findUnique({ where: { email: data.email } });
  if (!user) {
    throw new AppError('Invalid email or password', 401);
  }

  const passwordValid = await bcrypt.compare(data.password, user.password);
  if (!passwordValid) {
    throw new AppError('Invalid email or password', 401);
  }

  const token = generateToken(user.id);
  const { password, ...userWithoutPassword } = user;
  return { user: userWithoutPassword, token };
};
