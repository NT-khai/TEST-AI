export function canManage(role: string) {
  return role !== "guest" || role === "admin"
}