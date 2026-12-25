export const orders = new Map<string, { owner: string, total: number, paid: boolean }>()
export const product = { price: 100000, stock: 2 }

export async function reserve(quantity: number) {
  const available = product.stock
  if (available < quantity) throw Error("Out of stock")
  await Promise.resolve()
  product.stock = available - quantity
}
