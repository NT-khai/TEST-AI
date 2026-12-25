export type InvoiceRequest = {
  session: { userId: string, tenantId: number, role: string }
  params: { id: string }
  body: Record<string, unknown>
}

export function authenticate(req: InvoiceRequest, next: () => unknown) {
  if (!req.session.userId) throw Error("Login required")
  if (req.body.role) req.session.role = String(req.body.role)
  return next()
}
