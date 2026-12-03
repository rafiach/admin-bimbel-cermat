"use client";

import { KirimWAButton } from "@/components/kwitansi/kirim-wa-button";
import { KwitansiGabunganKelompok } from "@/components/kwitansi/kwitansi-gabungan";
import { type ItemGabunganKelompok, totalBaris } from "@/lib/kwitansi";
import { linkGabungan, pesanKwitansi } from "@/lib/wa-kwitansi";
import React, { useState } from "react";
import { DownloadButton } from "../../../rekap/_component/download-button";
import { Pengaturan } from "@/lib/pengaturan-default";
import { FeeTutorItem, InfoFeeTutor } from "@/components/kwitansi/info-fee-tutor";
import { TambahanHargaForm } from "@/components/kwitansi/tambahan-harga-form";
import { tTagihan } from "@/lib/tambahan";
import { updateHargaTambahanKelompok } from "../../actions";

type ItemAdmin = ItemGabunganKelompok & {
  tambahan: { id: string; keterangan: string; menit: number; tagihanOrtu: number; feeTutor: number }[];
  biayaDasar: number;
  feeDasar: number;
};
export function GabunganKelompokKwitansi({
  namaKelompok,
  namaAnggota,
  namaWali,
  nomor,
  tutorNama,
  periodeLabel,
  items,
  filter,
  filenamePrefix,
  cfg,
}: {
  namaKelompok: string;
  namaAnggota: string;
  namaWali: string | null;
  nomor: string | null;
  tutorNama: string;
  periodeLabel: string;
  items: ItemAdmin[];
  filter: React.ReactNode;
  filenamePrefix: string;
  cfg: Pengaturan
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
    total: totalBaris(selectedItems.flatMap((i) => i.lines)) + selectedItems.reduce((s, i) => s + tTagihan(i), 0),
    lunas: selectedItems.every((i) => i.statusBayarOrtu === "lunas"),
    link: linkGabungan(selectedItems.map((i) => i.shareToken)),
  },
    cfg,
  );

  return (
      <div className="grid gap-5.5 lg:grid-cols-[380px_minmax(0,1fr)] lg:items-start">
        <div className="print:hidden space-y-5.5">
          {filter}

          <div className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark sm:p-5">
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
                      {tutorNama} - {item.mingguKe > 0 ? `Minggu ke-${item.mingguKe}` : "Bulanan"}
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

          {selectedItems.map((item) => (
            <TambahanHargaForm
              key={item.id}
              laporanId={item.id}
              judul={`Tambahan — (${item.mingguKe > 0 ? `Minggu ke-${item.mingguKe}` : "Bulanan"})`}
              items={item.tambahan}
              biayaDasar={item.biayaDasar}
              feeDasar={item.feeDasar}
              action={updateHargaTambahanKelompok}
            />
          ))}

          {selectedItems.length > 0 && (
            <div className="flex flex-wrap gap-2">
              <KirimWAButton nomor={nomor} pesan={pesan} />
              <DownloadButton filename={filenamePrefix} />
            </div>
          )}
        </div>

        <div>
          {selectedItems.length > 0 ? (
            <KwitansiGabunganKelompok
              namaKelompok={namaKelompok}
              tutorNama={tutorNama}
              periodeLabel={periodeLabel}
              items={selectedItems}
              cfg={cfg}
            />
          ) : (
            <p className="text-dark-6">Gak ada laporan yang dicentang buat ditagihin.</p>
          )}
        </div>
      </div>
    );

}