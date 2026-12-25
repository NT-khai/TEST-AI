export const invoices = new Map([
  ["A", { ownerId: "Lan", tenantId: 1, amount: 120000, approved: false }],
  ["B", { ownerId: "An", tenantId: 2, amount: 90000, approved: false }]
])

export function findById(id: string) {
  return invoices.get(id)
}
