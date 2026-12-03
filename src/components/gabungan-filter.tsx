import { Combobox } from "@/components/FormElements/combobox";
import { BULAN_LABELS } from "@/components/periode-filter-form";

export function GabunganFilter({
  title, description, fieldName, fieldLabel, placeholder, options, defaultValue, bulan, tahun,
}: {
  title: string; description: string; fieldName: string; fieldLabel: string; placeholder: string;
  options: { value: string; label: string }[]; defaultValue?: string; bulan: number; tahun: number;
}) {
  const label = "mb-2 block text-sm font-medium text-dark dark:text-white";
  return (
    <div className="print:hidden rounded-[10px] border border-stroke bg-white p-5 shadow-1 dark:border-dark-3 dark:bg-gray-dark">
      <h4 className="mb-1 font-bold text-dark dark:text-white">{title}</h4>
      <p className="mb-4 text-sm text-dark-6">{description}</p>
      <form method="get" className="space-y-4">
        <div>
          <label className={label}>{fieldLabel}</label>
          <Combobox name={fieldName} placeholder={placeholder} defaultValue={defaultValue} options={options} />
        </div>
        <div className="grid grid-cols-[1fr_110px] gap-3">
          <div>
            <label className={label}>Bulan</label>
            <Combobox
              name="bulan" placeholder="Pilih bulan..."
              defaultValue={bulan ? String(bulan) : undefined}
              options={BULAN_LABELS.map((b, i) => ({ value: String(i + 1), label: b }))}
            />
          </div>
          <div>
            <label className={label}>Tahun</label>
            <input
              type="number" name="tahun" defaultValue={tahun || new Date().getFullYear()}
              className="w-full rounded-lg border border-stroke bg-transparent px-4 py-3 outline-none dark:border-dark-3"
            />
          </div>
        </div>
        <button type="submit" className="w-full rounded-lg bg-primary px-4 py-3 text-sm font-medium text-white hover:bg-opacity-90">
          Tampilkan
        </button>
      </form>
    </div>
  );
}