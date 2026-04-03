import jwt from "jsonwebtoken";

const normalizeRole = (role) => {
  if (typeof role !== "string") {
    return null;
  }

  const normalizedRole = role.toLowerCase().trim();
  return ["student", "instructor", "admin"].includes(normalizedRole)
    ? normalizedRole
    : null;
};

export const generateToken = (user) => {
  if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in environment variables");
  }

  return jwt.sign(
    {
      id: user._id,
      role: normalizeRole(user.role) || "student",
      email: user.email,
    },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};
