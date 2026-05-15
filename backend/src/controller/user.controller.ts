import { Request, Response } from "express";
import { User } from "../models/users.models.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { log } from "node:console";

export const createUser = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    throw ApiError.badRequest("Name, email, and password are required");
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw ApiError.conflict("Email already registered");
  }

  const newUser = await User.create({ name, email, password });

  res.status(201).json({
    success: true,
    data: {
      id: newUser._id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role,
    },
  });
});


export const getUser = asyncHandler(async (req: Request, res: Response) => {
    const user = await User.findById(req.params.id);
    if (!user) {
        throw ApiError.notFound("User");
    }
    res.status(200).json({
        success: true,
        data: user,
    });
});

export const getAllUsers = asyncHandler(async (req: Request, res: Response) => {
    const users = await User.find();
    res.status(200).json({
        success: true,
        data: users,
    });
});

export const signIn = asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    if (!email || !password) {
        throw ApiError.badRequest("Email and password are required");
    }
    const user = await User.findOne({ email });
    log("User found:", user);
    if (!user || user.password !== password) {
        throw ApiError.unauthorized("Invalid email or password");
    }
    res.status(200).json({
        success: true,
        message: "Sign-in successful",
    });
});