// app/calculator/Summary.tsx
"use client";
import { useCart } from "@/lib/store";

export default function Summary() {
  const result = useCart((s) => s.result); // subscribe เฉพาะผลคำนวณ
  return (
    <div className="mt-4 border rounded p-3 space-y-1">
      <div className="flex justify-between"><span>Subtotal</span><b>{result.subtotal.toFixed(2)}</b></div>
      <div className="flex justify-between"><span>Discount</span><b>-{result.discountApplied.toFixed(2)}</b></div>
      <div className="flex justify-between"><span>Taxable</span><b>{result.taxable.toFixed(2)}</b></div>
      <div className="flex justify-between"><span>Tax</span><b>{result.tax.toFixed(2)}</b></div>
      <div className="flex justify-between"><span>Shipping</span><b>{result.shipping.toFixed(2)}</b></div>
      <hr />
      <div className="flex justify-between text-lg">
        <span>Total</span><b>{result.total.toFixed(2)}</b>
      </div>
    </div>
  );
}
