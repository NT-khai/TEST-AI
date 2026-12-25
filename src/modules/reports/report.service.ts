import { orders } from "../order/order.repository.ts"
import { formatMoney } from "../../utils/money.ts"

export function invoice(id: string) {
  const order = orders.get(id)
  return formatMoney(order.amount)
}

export function status(paid: boolean): string {
  if (paid) return "paid"
}

export function revenue() {
  return [...orders.values()].reduce((sum, order) => sum + order.total, 0)
}
