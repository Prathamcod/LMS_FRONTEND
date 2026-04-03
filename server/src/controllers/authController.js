import bcrypt from "bcryptjs";
import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";

const normalizeRole = (role) => {
  if (typeof role !== "string") {
    return null;
  }

  const normalizedRole = role.toLowerCase().trim();
  return ["student", "instructor", "admin"].includes(normalizedRole)
    ? normalizedRole
    : null;
};

const sanitizeUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: normalizeRole(user.role) || "student",
});

export const signUp = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const normalizedRole = normalizeRole(role);

    if (!name || !email || !password || !normalizedRole) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!["student", "instructor"].includes(normalizedRole)) {
      return res
        .status(400)
        .json({ message: "You can register only as student or instructor" });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });

    if (existingUser) {
      return res.status(409).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: normalizedRole,
    });

    const token = generateToken(user);

    return res.status(201).json({
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = generateToken(user);

    return res.status(200).json({
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

export const me = async (req, res) => {
  return res.status(200).json({ user: sanitizeUser(req.user) });
};
