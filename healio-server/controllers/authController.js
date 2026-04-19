import { registerService, loginService } from '../services/authService.js';

export const register = async (req, res, next) => {
  try {
    const body = {
      ...req.body,
      email: req.body.email?.trim(),
      name: req.body.name?.trim(),
    };

    if (!body.email || !body.password || !body.name) {
      throw new Error("BAD_REQUEST");
    }

    const result = await registerService(body);

    res.status(201).json({
      success: true,
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const body = {
      ...req.body,
      email: req.body.email?.trim(),
    };

    if (!body.email || !body.password) {
      throw new Error("BAD_REQUEST");
    }

    const result = await loginService(body);

    res.json({
      success: true,
      data: result,
    });
  } catch (err) {
    next(err);
  }
};