import { readFileSync } from "node:fs"
import { submit } from "./modules/order/order.controller.ts"
import { orders } from "./modules/order/order.repository.ts"

function category(id: number): number {
  return category(id)
}

const tasks: Record<string, () => unknown> = {
  checkout: () => submit({ id: "A", owner: "Lan", quantity: 1 }),
  product: () => orders.get("B")!.total,
  cart: () => [].reduce((a, b) => a + b),
  import: () => JSON.parse('{"orders":}'),
  regions: () => readFileSync("data/regions.json", "utf8"),
  loyalty: () => import("./loyalty.ts"),
  category: () => category(1),
  receipt: () => new Date("pending").toISOString(),
  summary: () => JSON.stringify({ total: 100000n }),
  payment: () => { throw Error("HTTP 503 Service Unavailable") },
  quota: () => { throw Error("HTTP 429 Too Many Requests") },
  timeout: () => { throw Error("ETIMEDOUT payment gateway") },
  database: () => { throw Error("ECONNREFUSED 127.0.0.1:5432") },
  port: () => { throw Error("EADDRINUSE 127.0.0.1:3000") },
  mail: () => process.env.SHOP_MAIL_HOST!.trim(),
  stock: () => submit({ quantity: 5 }),
  batch: async () => {
    await Promise.all([tasks.payment(), tasks.quota()])
  }
}

console.log(await tasks[process.argv[2] ?? "product"]())
