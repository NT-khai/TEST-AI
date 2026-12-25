export interface OrderInput {
  id: string
  quantity: number
  owner: string
}

export const draft: OrderInput = { id: 123, quantity: "2" }
