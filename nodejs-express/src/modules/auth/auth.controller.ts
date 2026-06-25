import { asyncHandler } from '../../middleware/asyncHandler';
import { sendCreated, sendSuccess } from '../../utils/apiResponse';
import * as authService from './auth.service';

export const signup = asyncHandler(async (req, res) => {
  const { user, token } = await authService.signup(req.body);
  sendCreated(res, { user, token });
});

export const login = asyncHandler(async (req, res) => {
  const { user, token } = await authService.login(req.body);
  sendSuccess(res, { user, token });
});
