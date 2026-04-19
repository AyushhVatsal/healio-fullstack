import User from "../models/User.js";

// Find user by email
export const findUserByEmail = (email) => {
  return User.findOne({ email });
};

// Find user by ID
export const findUserById = (id) => {
  return User.findById(id);
};

// Create new user
export const createUser = (data) => {
  return User.create(data);
};