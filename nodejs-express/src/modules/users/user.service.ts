import { prisma } from '../../config/database';
import { AppError } from '../../middleware/errorHandler';
import type { CreateUserInput, UpdateUserInput } from './user.types';

export const findAll = async () => {
  return prisma.user.findMany({
    select: { id: true, email: true, name: true, createdAt: true },
  });
};

export const findById = async (id: number) => {
  const user = await prisma.user.findUnique({ where: { id } });
  if (!user) throw new AppError('User not found', 404);
  return user;
};

export const create = async (data: CreateUserInput) => {
  return prisma.user.create({ data });
};

export const update = async (id: number, data: UpdateUserInput) => {
  await findById(id); // ensures existence
  return prisma.user.update({ where: { id }, data });
};

export const remove = async (id: number) => {
  await findById(id);
  return prisma.user.delete({ where: { id } });
};
