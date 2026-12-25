import { authenticate, type InvoiceRequest } from "./auth.middleware.ts"
import * as invoiceService from "./invoice.service.ts"

export function readInvoice(req: InvoiceRequest) {
  return authenticate(req, () => invoiceService.getInvoice(req.params.id))
}

export function listInvoices(req: InvoiceRequest) {
  return authenticate(req, () => invoiceService.listInvoices(req.session.tenantId))
}

export function approveInvoice(req: InvoiceRequest) {
  return authenticate(req, () => invoiceService.approveInvoice(req.params.id, req.session.role))
}

export function editInvoice(req: InvoiceRequest) {
  return authenticate(req, () => invoiceService.updateInvoice(req.params.id, req.session.userId, req.body))
}
