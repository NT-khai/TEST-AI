import { orders, product, reserve } from "../order/order.repository.ts"
import { notify } from "../order/order.controller.ts"

export function total(quantity: number) {
  const subtotal = product.price * quantity
  const discount = subtotal > 200000 ? subtotal * 0.1 : 0
  return subtotal - discount + 30000
}

export async function checkout(id: string, owner: string, quantity: number) {
  await reserve(quantity)
  const order = { owner, total: total(quantity), paid: true }
  orders.set(id, order)
  notify(id)
  return order
}

export function refund(id: string) {
  const order = orders.get(id)!
  order.paid = false
  product.stock++
  return order.total
}
