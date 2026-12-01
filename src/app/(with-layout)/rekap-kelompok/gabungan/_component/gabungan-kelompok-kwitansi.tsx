"use client";

import { KirimWAButton } from "@/components/kwitansi/kirim-wa-button";
import { KwitansiGabunganKelompok } from "@/components/kwitansi/kwitansi-gabungan";
import { type ItemGabunganKelompok, totalBaris } from "@/lib/kwitansi";
import { linkGabungan, pesanKwitansi } from "@/lib/wa-kwitansi";
import { useState } from "react";
import { DownloadButton } from "../../../rekap/_component/download-button";
import { Pengaturan } from "@/lib/pengaturan-default";
import { FeeTutorItem, InfoFeeTutor } from "@/components/kwitansi/info-fee-tutor";

export function GabunganKelompokKwitansi({
  namaKelompok,
  namaAnggota,
  namaWali,
  nomor,
  tutorNama,
  periodeLabel,
  items,
  filenamePrefix,
  cfg,
  feeTutorItems
}: {
  namaKelompok: string;
  namaAnggota: string;
  namaWali: string | null;
  nomor: string | null;
  tutorNama: string;
  periodeLabel: string;
  items: ItemGabunganKelompok[];
  filenamePrefix: string;
  cfg: Pengaturan;
  feeTutorItems: FeeTutorItem[]
}) {
  const [selectedIds, setSelectedIds] = useState<string[]>(
    items.filter((i) => i.statusBayarOrtu !== "lunas").map((i) => i.id),
  );

  const toggleItem = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const selectedItems = items.filter((i) => selectedIds.includes(i.id));

  const pesan = pesanKwitansi(
  {
    namaPenerima: namaWali,
    namaSiswa: namaAnggota,
    periode: periodeLabel,
    total: totalBaris(selectedItems.flatMap((i) => i.lines)),
    lunas: selectedItems.every((i) => i.statusBayarOrtu === "lunas"),
    link: linkGabungan(selectedItems.map((i) => i.shareToken)),
  },
    cfg,
  );

  return (
    <>
      <div className="print:hidden rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark sm:p-6">
        <p className="mb-3 text-sm font-medium text-dark dark:text-white">
          Pilih laporan yang mau dimasukin ke kwitansi ini — yang udah &quot;Lunas&quot; otomatis gak dicentang:
        </p>
        <div className="space-y-2">
          {items.map((item) => (
            <label
              key={item.id}
              className="flex items-center justify-between gap-3 rounded-lg border border-stroke px-3 py-2 dark:border-dark-3"
            >
              <span className="flex items-center gap-3">
                <input type="checkbox" checked={selectedIds.includes(item.id)} onChange={() => toggleItem(item.id)} />
                <span className="text-sm text-dark dark:text-white">
                  {item.mingguKe > 0 ? `Minggu ke-${item.mingguKe}` : "Bulanan"}
                </span>
              </span>
              <span
                className={
                  item.statusBayarOrtu === "lunas"
                    ? "rounded-full bg-[#219653]/10 px-2.5 py-0.5 text-xs font-medium text-[#219653]"
                    : "rounded-full bg-[#D34053]/10 px-2.5 py-0.5 text-xs font-medium text-[#D34053]"
                }
              >
                {item.statusBayarOrtu === "lunas" ? "Lunas" : "Belum Lunas"}
              </span>
            </label>
          ))}
        </div>
      </div>

      {selectedItems.length > 0 ? (
        <>
          <div className="print:hidden mt-5 flex items-center justify-end gap-2">
            <KirimWAButton nomor={nomor} pesan={pesan} />
            <DownloadButton filename={filenamePrefix} />
          </div>
          <div className="mt-5">
            <InfoFeeTutor items={feeTutorItems.filter((f) => selectedIds.includes(f.id))} />
          </div>

          <div className="mt-5">
            <KwitansiGabunganKelompok
              namaKelompok={namaKelompok}
              tutorNama={tutorNama}
              periodeLabel={periodeLabel}
              items={selectedItems}
              cfg={cfg}
            />
          </div>
        </>
      ) : (
        <p className="print:hidden mt-5 text-dark-6">Gak ada laporan yang dicentang buat ditagihin.</p>
      )}
    </>
  );
}