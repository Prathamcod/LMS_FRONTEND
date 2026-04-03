import jwt from "jsonwebtoken";
import User from "../models/User.js";

const normalizeRole = (role) => {
  if (typeof role !== "string") {
    return null;
  }

  const normalizedRole = role.toLowerCase().trim();
  return ["student", "instructor", "admin"].includes(normalizedRole)
    ? normalizedRole
    : null;
};

export const protect = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ message: "Invalid session" });
    }

    const resolvedRole =
      normalizeRole(user.role) || normalizeRole(decoded.role) || "student";

    user.role = resolvedRole;

    req.user = user;
    next();
  } catch {
    return res.status(401).json({ message: "Invalid token" });
  }
};

export const permit = (...roles) => (req, res, next) => {
  const allowedRoles = roles
    .map(normalizeRole)
    .filter(Boolean);
  const userRole = normalizeRole(req.user?.role);

  if (!req.user || !userRole || !allowedRoles.includes(userRole)) {
    return res.status(403).json({ message: "Forbidden" });
  }

  next();
};
