import { SubmitButton } from "@/components/FormElements/submit-button";

export function TambahanHargaForm({
  laporanId,
  items,
  biayaDasar,
  feeDasar,
  action,
}: {
  laporanId: string;
  items: { id: string; keterangan: string; menit: number; tagihanOrtu: number; feeTutor: number }[];
  biayaDasar: number;
  feeDasar: number;  
  action: (formData: FormData) => void;
}) {
  if (items.length === 0) return null;

  return (
    <form
      key={items.map((i) => `${i.tagihanOrtu}-${i.feeTutor}`).join("-")}
      action={action}
      className="print:hidden mx-auto max-w-2xl rounded-[10px] border border-stroke bg-white p-5 shadow-1 dark:border-dark-3 dark:bg-gray-dark"
    >
      <input type="hidden" name="laporanId" value={laporanId} />
      <h4 className="mb-1 text-sm font-semibold text-dark dark:text-white">Tambahan Waktu dari Tutor</h4>
      <p className="mb-3 text-xs text-dark-6">
        Masukkan Tambahan Tagihan Ortu & Fee Tutor, lalu simpan
      </p>

      <div className="space-y-3">
        {items.map((t) => (
            <div key={t.id} className="flex flex-wrap items-center gap-3">
                <input type="hidden" name="tambahanId" value={t.id} />
                <span className="min-w-[140px] flex-1 text-sm text-dark dark:text-white">
                    {t.keterangan} <span className="text-dark-6">({t.menit} menit)</span>
                </span>
                <input
                    type="number"
                    name="tagihanOrtu"
                    min={0}
                    defaultValue={t.tagihanOrtu || ""}
                    placeholder={`Ortu: ${Math.round((biayaDasar * t.menit) / 100)}`}
                    className="w-32 rounded-lg border border-stroke bg-transparent px-3 py-2 text-sm outline-none dark:border-dark-3"
                />
                <input
                    type="number"
                    name="feeTutor"
                    min={0}
                    defaultValue={t.feeTutor || ""}
                    placeholder={`Tutor: ${Math.round((feeDasar * t.menit) / 100)}`}
                    className="w-32 rounded-lg border border-stroke bg-transparent px-3 py-2 text-sm outline-none dark:border-dark-3"
                />
            </div>
        ))}
      </div>

      <SubmitButton className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:bg-opacity-90 disabled:opacity-60">
        Simpan Harga Tambahan
      </SubmitButton>
    </form>
  );
}