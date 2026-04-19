import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {
  findUserByEmail,
  createUser,
} from "../repositories/userRepository.js";

const generateToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET_NOT_DEFINED");
  }

  return jwt.sign(
    { id: user._id, name: user.name },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

export const registerService = async ({ name, email, password }) => {
  const normalizedEmail = email.toLowerCase();

  const existing = await findUserByEmail(normalizedEmail);
  if (existing) throw new Error("EMAIL_TAKEN");

  const hashed = await bcrypt.hash(password, 10);

  const user = await createUser({
    name,
    email: normalizedEmail,
    password: hashed,
  });

  return {
    token: generateToken(user),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  };
};

export const loginService = async ({ email, password }) => {
  const normalizedEmail = email.toLowerCase();

  const user = await findUserByEmail(normalizedEmail);

  const valid =
    user && (await bcrypt.compare(password, user.password));

  if (!valid) throw new Error("INVALID_CREDENTIALS");

  return {
    token: generateToken(user),
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
    },
  };
};