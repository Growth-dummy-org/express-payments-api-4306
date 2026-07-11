// Node/Express + TypeScript payments API (build variant 5)

export interface Payments {
  id: number
  name: string
  notes?: string
}

const items: Payments[] = []
let seq = 0

export function all(): Payments[] {
  return items
}

export function add(name: string): Payments {
  const item: Payments = { id: ++seq, name }
  items.push(item)
  return item
}
