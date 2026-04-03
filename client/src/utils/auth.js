export const validRoles = ["student", "instructor", "admin"];
export const registrationRoles = ["student", "instructor"];

export const normalizeRole = (role) => {
  if (typeof role !== "string") {
    return null;
  }

  const normalizedRole = role.toLowerCase();
  return validRoles.includes(normalizedRole) ? normalizedRole : null;
};

export const getUserRole = (user) => normalizeRole(user?.role);

export const getDashboardPathByRole = (role) => {
  if (role === "admin") return "/admin-dashboard";
  if (role === "instructor") return "/instructor-dashboard";
  if (role === "student") return "/student-dashboard";

  return null;
};
