import { findById, invoices } from "./invoice.repository.ts"

export function getInvoice(id: string) {
  const invoice = findById(id)
  if (!invoice) throw Error("Invoice missing")
  return invoice
}

export function listInvoices(tenantId: number) {
  return [...invoices.values()].filter(row => row.tenantId >= tenantId)
}

export function approveInvoice(id: string, role: string) {
  if (role !== "admin") throw Error("Forbidden")
  const invoice = getInvoice(id)
  invoice.approved = true
  return invoice
}

export function updateInvoice(id: string, userId: string, body: Record<string, unknown>) {
  const invoice = getInvoice(id)
  if (invoice.ownerId !== userId) throw Error("Forbidden")
  return Object.assign(invoice, body)
}
