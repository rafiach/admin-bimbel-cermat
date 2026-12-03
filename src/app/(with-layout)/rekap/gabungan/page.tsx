import { db } from "@/lib/db";
import { GabunganKwitansi } from "./_component/gabungan-kwitansi";
import { Combobox } from "@/components/FormElements/combobox";
import { toItemPrivat } from "@/lib/kwitansi";
import { nomorDariWaLink } from "@/lib/wa-kwitansi";
import { waLink } from "@/lib/phone";
import { getPengaturan } from "@/lib/pengaturan";
import { FeeTutorItem } from "@/components/kwitansi/info-fee-tutor";
import { GabunganFilter } from "@/components/gabungan-filter";

export const dynamic = "force-dynamic";
export const metadata = { title: "Kwitansi Gabungan" };

const BULAN = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

export default async function KwitansiGabunganPage({
  searchParams,
}: {
  searchParams: Promise<{ siswaId?: string; bulan?: string; tahun?: string }>;
}) {
  const params = await searchParams;
  const cfg = await getPengaturan();
  const siswaList = await db.siswa.findMany({ orderBy: { nama: "asc" } });

  const siswaId = params.siswaId;
  const bulan = Number(params.bulan);
  const tahun = Number(params.tahun);

  const laporan =
    siswaId && bulan && tahun
      ? await db.laporanBulanan.findMany({
          where: { bulan, tahun, kelas: { siswaId } },
          include: { kelas: { include: { siswa: true, tutor: true } }, tambahan:true },
          orderBy: { createdAt: "asc" },
        })
      : [];

  const namaSiswa = laporan[0]?.kelas.siswa.nama;

  const items = laporan.map((l) => ({
    ...toItemPrivat(l),
    tambahan: l.tambahan,
    biayaDasar: l.kelas.biayaOrtu,
    feeDasar: l.kelas.feeTutor,
  }));

  const filter = (
    <GabunganFilter
      title="Kwitansi Gabungan"
      description="Buat 1 kwitansi kalau dalam 1 periode privat punya beberapa laporan."
      fieldName="siswaId"
      fieldLabel="Siswa"
      placeholder="Cari nama siswa..."
      options={siswaList.map((s) => ({ value: s.id, label: s.nama }))}
      defaultValue={siswaId}
      bulan={bulan}
      tahun={tahun}
    />
  );

  if (items.length === 0) {
    return (
      <div className="max-w-md space-y-5.5">
        {filter}
        {siswaId && bulan && tahun && <p className="text-dark-6">Gak ada laporan buat siswa & periode ini.</p>}
      </div>
    );
  }

  return (
    <GabunganKwitansi
      filter={filter}
      namaSiswa={namaSiswa!}
      namaOrtu={laporan[0].kelas.siswa.namaOrtu}
      nomor={nomorDariWaLink(waLink(laporan[0].kelas.siswa.noHpOrtu))}
      periodeLabel={`${BULAN[bulan - 1]} ${tahun}`}
      items={items}
      filenamePrefix={`kwitansi-gabungan-${namaSiswa}-${BULAN[bulan - 1]}-${tahun}`}
      cfg={cfg}
    />
  );
}