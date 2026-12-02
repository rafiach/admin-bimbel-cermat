"use client";

import { useState } from "react";

type Item = { keterangan: string; menit: string };

const baseFieldClass =
  "rounded-lg border border-stroke bg-transparent px-4 py-3 text-base outline-none focus:border-[#F35C2B] dark:border-dark-3";

export function TambahanWaktuFields() {
  const [items, setItems] = useState<Item[]>([]);

  const update = (i: number, patch: Partial<Item>) =>
    setItems((prev) => prev.map((it, idx) => (idx === i ? { ...it, ...patch } : it)));

  const data = items
    .filter((it) => it.keterangan.trim())
    .map((it) => ({ keterangan: it.keterangan.trim(), menit: Number(it.menit) }));

  return (
    <div className="rounded-lg border border-dashed border-stroke p-4 dark:border-dark-3">
      <p className="mb-3 text-sm font-medium text-dark dark:text-white">
        Ada tambahan waktu? (opsional)
      </p>
      <input type="hidden" name="tambahanData" value={JSON.stringify(data)} />

      <div className="space-y-3">
        {items.map((it, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              type="text"
              value={it.keterangan}
              onChange={(e) => update(i, { keterangan: e.target.value })}
              placeholder="Misal: Senin 3 Nov"
              className={`${baseFieldClass} min-w-0 flex-1`}
            />
            <select
              value={it.menit}
              onChange={(e) => update(i, { menit: e.target.value })}
              className={`${baseFieldClass} !w-32 shrink-0`}
            >
              <option value="30">30 menit</option>
              <option value="60">60 menit</option>
            </select>
            <button
              type="button"
              onClick={() => setItems((prev) => prev.filter((_, idx) => idx !== i))}
              className="shrink-0 px-2 text-xl text-dark-6 hover:text-red-500"
              aria-label="Hapus"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => setItems((prev) => [...prev, { keterangan: "", menit: "30" }])}
        className="mt-3 text-sm font-medium text-[#F35C2B]"
      >
        + Tambah waktu
      </button>
    </div>
  );
}