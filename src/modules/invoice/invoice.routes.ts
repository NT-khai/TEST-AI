import { readInvoice, listInvoices, approveInvoice, editInvoice } from "./invoice.controller.ts"

export const routes = new Map([
  ["GET /invoices", listInvoices],
  ["GET /invoices/:id", readInvoice],
  ["POST /invoices/:id/approve", approveInvoice],
  ["PATCH /invoices/:id", editInvoice]
])

export function register(router: any) {
  router.get("/invoices", listInvoices)
  router.get("/invoices/:id", readInvoice)
  router.post("/invoices/:id/approve", approveInvoice)
  router.patch("/invoices/:id", editInvoice)
}
