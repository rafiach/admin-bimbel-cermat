import { db } from "@/lib/db";
import Link from "next/link";
import { StatCard } from "./stat-card";
import { MarginIcon, TagihanIcon } from "./icons";

import { getPengaturan } from "@/lib/pengaturan";
import { tFee, tTagihan } from "@/lib/tambahan";

export async function BillingCards({ bulan, tahun }: { bulan: number; tahun: number }) {
  const cfg = await getPengaturan();

  const [laporanKelas, laporanKelompok] = await Promise.all([
    db.laporanBulanan.findMany({ where: { bulan, tahun }, include: { kelas: true, tambahan: true } }),
    db.laporanKelompok.findMany({
      where: { bulan, tahun },
      include: { kelompok: { include: { anggota: true } }, anggotaLaporan: true, tambahan: true },
    }),
  ]);

  const hitungKelas = (l: (typeof laporanKelas)[number]) => ({
    tagihan: l.jumlahHadir * l.kelas.biayaOrtu + l.jumlahIzin * cfg.feeIzin + tTagihan(l),
    fee: l.jumlahHadir * l.kelas.feeTutor + l.jumlahIzin * cfg.feeIzin + tFee(l),
  });

  const hitungKelompok = (l: (typeof laporanKelompok)[number]) => {
    const harga = l.hargaKelompokFinal ?? l.kelompok.hargaKelompok;
    let tagihan = l.jumlahKelompok * harga + l.jumlahIzin * cfg.feeIzin + tTagihan(l);
    let fee = l.jumlahKelompok * l.kelompok.feeTutorKelompok + l.jumlahIzin * cfg.feeIzin + tFee(l);
    for (const a of l.anggotaLaporan) {
      const ang = l.kelompok.anggota.find((x) => x.siswaId === a.siswaId);
      tagihan += a.jumlahIndividu * (ang?.hargaPrivat ?? 0);
      fee += a.jumlahIndividu * (ang?.feeTutor ?? 0);
    }
    return { tagihan, fee };
  };

  const belumLunas =
    laporanKelas.filter((l) => l.statusBayarOrtu !== "lunas").reduce((s, l) => s + hitungKelas(l).tagihan, 0) +
    laporanKelompok.filter((l) => l.statusBayarOrtu !== "lunas").reduce((s, l) => s + hitungKelompok(l).tagihan, 0);

  const totalMargin =
    laporanKelas.reduce((s, l) => { const h = hitungKelas(l); return s + h.tagihan - h.fee; }, 0) +
    laporanKelompok.reduce((s, l) => { const h = hitungKelompok(l); return s + h.tagihan - h.fee; }, 0);
  const bulanLabel = new Date(tahun, bulan - 1, 1).toLocaleDateString("id-ID", { month: "long", year: "numeric" });

  return (
    <div className="flex h-full flex-col gap-4">
      <div className="flex flex-1 flex-col gap-4">
        <StatCard
          label={`Tagihan Belum Lunas — ${bulanLabel}`}
          value={`Rp ${belumLunas.toLocaleString("id-ID")}`}
          icon={<TagihanIcon className="h-6 w-6" />}
          className="flex-1"
        />
        <StatCard
          label={`Margin Bimbel — ${bulanLabel}`}
          value={`Rp ${totalMargin.toLocaleString("id-ID")}`}
          icon={<MarginIcon className="h-6 w-6" />}
          className="flex-1"
        />
      </div>
    </div>
  );
}
