// app/calculator/InputPanel.tsx
"use client";
import { useCart } from "@/lib/store";

export default function InputPanel() {
  const items = useCart((s) => s.items);
  const setItem = useCart((s) => s.setItem);
  const setFees = useCart((s) => s.setFees);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-semibold">รายการสินค้า</h3>
        {items.map((it) => (
          <div key={it.id} className="grid grid-cols-4 gap-2 items-center mt-2">
            <input
              className="border p-2"
              value={it.name}
              onChange={(e) => setItem(it.id, { name: e.target.value })}
            />
            <input
              className="border p-2"
              type="number"
              value={it.qty}
              onChange={(e) => setItem(it.id, { qty: +e.target.value || 0 })}
            />
            <input
              className="border p-2"
              type="number"
              value={it.price}
              onChange={(e) => setItem(it.id, { price: +e.target.value || 0 })}
            />
            <span className="text-right pr-2">{(it.qty * it.price).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <label className="flex items-center gap-2">
          ส่วนลด
          <input
            className="border p-2 w-full"
            type="number"
            onChange={(e) => setFees({ discount: +e.target.value || 0 })}
            placeholder="0"
          />
        </label>
        <label className="flex items-center gap-2">
          ภาษี (%)
          <input
            className="border p-2 w-full"
            type="number"
            onChange={(e) => setFees({ taxRate: +e.target.value || 0 })}
            placeholder="7"
          />
        </label>
        <label className="flex items-center gap-2">
          ค่าขนส่ง
          <input
            className="border p-2 w-full"
            type="number"
            onChange={(e) => setFees({ shipping: +e.target.value || 0 })}
            placeholder="0"
          />
        </label>
      </div>
    </div>
  );
}
