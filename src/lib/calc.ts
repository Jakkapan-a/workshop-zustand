// lib/calc.ts
export type Item = { id: string; name: string; qty: number; price: number };
export type Fees = { discount: number; taxRate: number; shipping: number };

export type CalcResult = {
  subtotal: number;
  discountApplied: number;
  taxable: number;
  tax: number;
  shipping: number;
  total: number;
};

export function compute(items: Item[], fees: Fees): CalcResult {
  const subtotal = items.reduce((s, it) => s + it.qty * it.price, 0);
  const discountApplied = Math.min(Math.max(fees.discount, 0), subtotal); // clamp 0..subtotal
  const taxable = Math.max(subtotal - discountApplied, 0);
  const tax = +(taxable * (fees.taxRate / 100)).toFixed(2);
  const shipping = Math.max(fees.shipping, 0);
  const total = +(taxable + tax + shipping).toFixed(2);
  return { subtotal, discountApplied, taxable, tax, shipping, total };
}
