export type FeeTutorItem = {
  id: string;
  label: string;          // mis. "Pak Budi — Minggu ke-1"
  rincian: string;        // mis. "4x @Rp 50.000 + 1x @Rp 10.000 (izin)"
  total: number;
  norekTutor: string | null;
  tutorNama: string;
  statusBayarTutor: string;
};

export function InfoFeeTutor({ items }: { items: FeeTutorItem[] }) {
  if (items.length === 0) return null;
  const total = items.reduce((s, i) => s + i.total, 0);

  return (
    <div className="print:hidden mx-auto max-w-2xl rounded-[10px] border border-stroke bg-white p-5 shadow-1 dark:border-dark-3 dark:bg-gray-dark">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-sm font-semibold text-dark dark:text-white">Info Pembayaran Tutor</h4>
        <span className="text-sm font-bold text-dark dark:text-white">
          Total: Rp {total.toLocaleString("id-ID")}
        </span>
      </div>

      <div className="space-y-3">
        {items.map((i) => (
          <div
            key={i.id}
            className="grid grid-cols-1 gap-4 rounded-lg border border-stroke bg-[#F7F9FC] p-4 dark:border-dark-3 dark:bg-dark-2 sm:grid-cols-2"
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-dark-6">{i.label}</p>
              <p className="mt-1 text-lg font-bold text-dark dark:text-white">
                Rp {i.total.toLocaleString("id-ID")}
              </p>
              <p className="mt-1 text-xs text-dark-6">{i.rincian}</p>
              <span
                className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${
                  i.statusBayarTutor === "sudah"
                    ? "bg-[#219653]/10 text-[#219653]"
                    : "bg-[#D34053]/10 text-[#D34053]"
                }`}
              >
                {i.statusBayarTutor === "sudah" ? "Sudah dibayar" : "Belum dibayar"}
              </span>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-dark-6">
                No Rekening / E-Wallet Tutor
              </p>
              <p className="mt-1 break-all font-mono text-lg font-bold text-dark dark:text-white">
                {i.norekTutor || "-"}
              </p>
              <p className="mt-1 text-xs text-dark-6">a.n. {i.tutorNama}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}