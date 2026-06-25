import { Response } from 'express';

interface SuccessResponse<T> {
  success: true;
  data: T;
}

interface SuccessMessageResponse {
  success: true;
  message: string;
}

export const sendSuccess = <T>(res: Response, data: T, statusCode = 200) => {
  const body: SuccessResponse<T> = { success: true, data };
  return res.status(statusCode).json(body);
};

export const sendCreated = <T>(res: Response, data: T) => {
  return sendSuccess(res, data, 201);
};

export const sendMessage = (res: Response, message: string, statusCode = 200) => {
  const body: SuccessMessageResponse = { success: true, message };
  return res.status(statusCode).json(body);
};

export const sendNoContent = (res: Response) => {
  return res.status(204).send();
};

export const sendPaginated = <T>(
  res: Response,
  data: T[],
  pagination: {
    page: number;
    limit: number;
    total: number;
  },
) => {
  return res.status(200).json({
    success: true,
    data,
    pagination: {
      page: pagination.page,
      limit: pagination.limit,
      total: pagination.total,
      totalPages: Math.ceil(pagination.total / pagination.limit),
    },
  });
};
