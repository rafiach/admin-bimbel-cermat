import { Combobox } from "@/components/FormElements/combobox";
import { db } from "@/lib/db";
import { GabunganKelompokKwitansi } from "./_component/gabungan-kelompok-kwitansi";
import { toItemKelompok } from "@/lib/kwitansi";
import { nomorDariWaLink } from "@/lib/wa-kwitansi";
import { waLink } from "@/lib/phone";
import { getPengaturan } from "@/lib/pengaturan";
import { FeeTutorItem } from "@/components/kwitansi/info-fee-tutor";
import { GabunganFilter } from "@/components/gabungan-filter";
import { GabunganKwitansi } from "../../rekap/gabungan/_component/gabungan-kwitansi";

export const dynamic = "force-dynamic";
export const metadata = { title: "Kwitansi Gabungan Kelompok" };

const BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];



export default async function KwitansiGabunganKelompokPage({
  searchParams,
}: {
  searchParams: Promise<{ kelompokId?: string; bulan?: string; tahun?: string }>;
}) {
  const params = await searchParams;
  const cfg = await getPengaturan();
  const kelompokList = await db.kelompok.findMany({ orderBy: { nama: "asc" } });

  const kelompokId = params.kelompokId;
  const bulan = Number(params.bulan);
  const tahun = Number(params.tahun);

  const laporan =
    kelompokId && bulan && tahun
      ? await db.laporanKelompok.findMany({
          where: { kelompokId, bulan, tahun },
          include: { kelompok: { include: { tutor: true, anggota: { include: { siswa: true } } } }, anggotaLaporan: { include: { siswa: true } }, tambahan:true },
          orderBy: { createdAt: "asc" },
        })
      : [];

  const namaKelompok = laporan[0]?.kelompok.nama;
  const tutorNama = laporan[0]?.kelompok.tutor.nama;

  const items = laporan.map((l) => ({
    ...toItemKelompok(l, cfg.feeIzin),
    tambahan: l.tambahan,
    biayaDasar: l.hargaKelompokFinal ?? l.kelompok.hargaKelompok,
    feeDasar: l.kelompok.feeTutorKelompok,
  }));
  const filter = (
      <GabunganFilter
        title="Kwitansi Gabungan"
        description="Buat 1 kwitansi kalau dalam 1 periode privat punya beberapa laporan."
        fieldName="kelompokId"
        fieldLabel="Kelompok"
        placeholder="Cari nama siswa..."
        options={kelompokList.map((s) => ({ value: s.id, label: s.nama }))}
        defaultValue={kelompokId}
        bulan={bulan}
        tahun={tahun}
      />
    );
  
    if (items.length === 0) {
      return (
        <div className="max-w-md space-y-5.5">
          {filter}
          {kelompokId && bulan && tahun && <p className="text-dark-6">Gak ada laporan buat kelompok & periode ini.</p>}
        </div>
      );
    }
  
    return (
      <GabunganKelompokKwitansi
        namaKelompok={namaKelompok!}
        namaAnggota={laporan[0].kelompok.anggota.map((a) => a.siswa.nama).join(" & ")}
        namaWali={laporan[0].kelompok.namaWali}
        nomor={nomorDariWaLink(waLink(laporan[0].kelompok.noHpWali))}
        tutorNama={tutorNama!}
        periodeLabel={`${BULAN[bulan - 1]} ${tahun}`}
        items={items}
        filter={filter}
        filenamePrefix={`kwitansi-gabungan-${namaKelompok}-${BULAN[bulan - 1]}-${tahun}`}
        cfg={cfg}
      />
    );
}