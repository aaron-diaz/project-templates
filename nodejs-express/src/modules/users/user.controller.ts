import { Request, Response } from 'express';
import { asyncHandler } from '../../middleware/asyncHandler';
import * as userService from './user.service';

export const getUsers = asyncHandler(async (req: Request, res: Response) => {
  const users = await userService.findAll();
  res.json({ success: true, data: users });
});

export const getUserById = asyncHandler(async (req: Request, res: Response) => {
  const user = await userService.findById(Number(req.params.id));
  res.json({ success: true, data: user });
});

export const createUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await userService.create(req.body);
  res.status(201).json({ success: true, data: user });
});

export const updateUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await userService.update(Number(req.params.id), req.body);
  res.json({ success: true, data: user });
});

export const deleteUser = asyncHandler(async (req: Request, res: Response) => {
  await userService.remove(Number(req.params.id));
  res.status(200).json({ success: true, message: 'User deleted' });
});
