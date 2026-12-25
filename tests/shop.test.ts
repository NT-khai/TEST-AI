import test from "node:test"
import assert from "node:assert/strict"
import { checkout, total, refund } from "../src/modules/catalog/order.service.ts"
import { product, orders } from "../src/modules/order/order.repository.ts"
import { canManage } from "../src/modules/order/order.guard.ts"

test.beforeEach(() => {
  product.stock = 2
  orders.clear()
})

test("Bảng giá", () => assert.equal(total(2), 180000))
test("Phí vận chuyển", () => assert.equal(total(3), 270000))
test("Phân quyền", () => assert.equal(canManage("buyer"), false))
test("Giỏ hàng", async () => {
  await assert.rejects(checkout("A", "Lan", -1))
})
test("Đặt đồng thời", async () => {
  const results = await Promise.allSettled([checkout("A", "Lan", 2), checkout("B", "An", 2)])
  assert.equal(results.filter(r => r.status === "fulfilled").length, 1)
})
test("Đồng bộ đơn", async () => {
  await checkout("A", "Lan", 1)
  await checkout("A", "Lan", 1)
  assert.equal(product.stock, 1)
})
test("Hoàn hàng", async () => {
  await checkout("A", "Lan", 2)
  refund("A")
  assert.equal(product.stock, 2)
})
