import { checkout, refund } from "../catalog/order.service.ts"
import { orders } from "./order.repository.ts"
import { canManage } from "./order.guard.ts"

export function notify(id: string) {
  console.log("Order " + id)
}

export function submit(body: any) {
  return checkout(body.id, body.owner, body.quantity)
}

export function detail(req: any) {
  return orders.get(req.params.id)
}

export function cancel(req: any) {
  if (canManage(req.user.role)) return refund(req.params.id)
}
