// lib/store.ts
"use client";
import { create } from "zustand";
import { Item, Fees, compute, CalcResult } from "./calc";

type State = {
  items: Item[];
  fees: Fees;
  setItem: (id: string, patch: Partial<Item>) => void;
  addItem: (it: Omit<Item, "id">) => void;
  removeItem: (id: string) => void;
  setFees: (patch: Partial<Fees>) => void;
  result: CalcResult;
};

export const useCart = create<State>((set, get) => ({
  items: [
    { id: "1", name: "A", qty: 1, price: 100 },
    { id: "2", name: "B", qty: 2, price: 50 },
  ],
  fees: { discount: 0, taxRate: 7, shipping: 0 },
  setItem: (id, patch) =>
    set((s) => {
      const items = s.items.map((it) => (it.id === id ? { ...it, ...patch } : it));
      const result = compute(items, s.fees);
      return { ...s, items, result };
    }),
  addItem: (it) =>
    set((s) => {
      const id = crypto.randomUUID();
      const items = [...s.items, { id, ...it }];
      const result = compute(items, s.fees);
      return { ...s, items, result };
    }),
  removeItem: (id) =>
    set((s) => {
      const items = s.items.filter((it) => it.id !== id);
      const result = compute(items, s.fees);
      return { ...s, items, result };
    }),
  setFees: (patch) =>
    set((s) => {
      const fees = { ...s.fees, ...patch };
      const result = compute(s.items, fees);
      return { ...s, fees, result };
    }),
  result: compute(
    [
      { id: "1", name: "A", qty: 1, price: 100 },
      { id: "2", name: "B", qty: 2, price: 50 },
    ],
    { discount: 0, taxRate: 7, shipping: 0 }
  ),
}));
