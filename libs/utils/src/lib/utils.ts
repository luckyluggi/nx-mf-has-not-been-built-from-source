const getInitials = (name: string) => {
  if (!name) return "?";
  return name
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase())
      .join("")
      .slice(0, 2);
};

const getCurretTime = () => {
  return new Date().toLocaleTimeString();
};

export { getInitials, getCurretTime };