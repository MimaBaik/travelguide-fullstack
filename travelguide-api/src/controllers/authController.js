import jwt from "jsonwebtoken";
import User from "../models/User.js";

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

export const register = async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({ message: "Nama lengkap, email, dan password wajib diisi." });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: "Password minimal 8 karakter." });
    }

    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(409).json({ message: "Email sudah terdaftar." });
    }

    const user = await User.create({ fullName, email, password });
    const token = signToken(user._id);

    res.status(201).json({ user, token });
  } catch (err) {
    next(err);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email dan password wajib diisi." });
    }

    const user = await User.findOne({ email }).select("+password");
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: "Email atau password salah." });
    }

    const token = signToken(user._id);
    res.json({ user, token });
  } catch (err) {
    next(err);
  }
};

export const getProfile = async (req, res) => {
  res.json({ user: req.user });
};
