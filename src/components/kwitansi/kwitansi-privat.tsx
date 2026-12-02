import { labelPeriode, tagihanPrivat } from "@/lib/kwitansi";
import { Info, KwitansiFrame, RekapBelajar, TotalTagihan } from "./kwitansi-parts";
import { Pengaturan } from "@/lib/pengaturan-default";

export type KwitansiPrivatData = {
  bulan: number;
  tahun: number;
  mingguKe: number;
  jumlahHadir: number;
  jumlahIzin: number;
  statusBayarOrtu: string;
  materiDipelajari: string | null;
  pemahamanMateri: number;
  keaktifanBelajar: number;
  kemandirian: number;
  kedisiplinan: number;
  catatanSiswa: string | null;
  kelas: {
    jadwal: string;
    biayaOrtu: number;
    siswa: { nama: string };
    tutor: { nama: string };
  };
  tambahan: {
    keterangan: string;
    menit: number;
    tagihanOrtu: number;
  }[];
};

export function KwitansiPrivat({ laporan, cfg }: { laporan: KwitansiPrivatData; cfg: Pengaturan }) {
  const { kelas } = laporan;
  const tambahan = laporan.tambahan.filter((t) => t.tagihanOrtu > 0);
  const totalTambahan = tambahan.reduce((s,t) => s + t.tagihanOrtu, 0)
  const total = tagihanPrivat(laporan.jumlahHadir, laporan.jumlahIzin, kelas.biayaOrtu, cfg.feeIzin + totalTambahan);

  return (
    <KwitansiFrame subtitle={cfg.subjudulPrivat} cfg={cfg}>
      <div className="mb-6 grid grid-cols-2 gap-3 rounded-lg p-4 text-sm">
        <Info label="Nama Siswa" value={kelas.siswa.nama} />
        <Info label="Tutor" value={kelas.tutor.nama} />
        <Info label="Periode" value={labelPeriode(laporan.bulan, laporan.tahun, laporan.mingguKe)} />
        <Info label="Jadwal" value={kelas.jadwal} />
      </div>

      <table className="mb-6 w-full border-collapse text-sm">
        <tbody>
          <tr className="border-b border-stroke">
            <td className="py-2 text-dark">Jumlah Hadir</td>
            <td className="py-2 text-right text-dark">{laporan.jumlahHadir}x</td>
          </tr>
          <tr className="border-b border-stroke">
            <td className="py-2 text-dark">Biaya per Pertemuan</td>
            <td className="py-2 text-right text-dark">
              Rp {kelas.biayaOrtu.toLocaleString("id-ID")}
            </td>
          </tr>
          {laporan.jumlahIzin > 0 && (
            <tr className="border-b border-stroke">
              <td className="py-2 text-dark">Izin Mendadak</td>
              <td className="py-2 text-right text-dark-6">
                {laporan.jumlahIzin}x @Rp {cfg.feeIzin.toLocaleString("id-ID")}
              </td>
            </tr>
          )}
          {tambahan.map((t, i) => (
            <tr key={i} className="border-b border-stroke">
              <td className="py-2 text-dark">Tambahan waktu {t.menit} menit — {t.keterangan}</td>
              <td className="py-2 text-right text-dark">Rp {t.tagihanOrtu.toLocaleString("id-ID")}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <TotalTagihan total={total} lunas={laporan.statusBayarOrtu === "lunas"} />

      <RekapBelajar
        data={laporan}
        judul="Rekap Perkembangan Belajar"
        labelCatatan="Catatan & saran untuk siswa:"
      />
    </KwitansiFrame>
  );
}