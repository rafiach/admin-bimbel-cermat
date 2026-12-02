import InputGroup from "@/components/FormElements/InputGroup";
import { PhoneInputGroup } from "@/components/FormElements/phone-input";
import { SubmitButton } from "@/components/FormElements/submit-button";
import { notFound } from "next/navigation";
import { kirimPendaftaran } from "../actions";

export const metadata = { title: "Pendaftaran - Bimbel Cermat" };

export default async function DaftarPage({
  params,
}: {
  params: Promise<{ tipe: string }>;
}) {
  const { tipe } = await params;
  if (tipe !== "tutor" && tipe !== "siswa") notFound();

  const action = kirimPendaftaran.bind(null, tipe);

  return (
    <div className="min-h-dvh bg-gradient-to-b from-[#FFF3EC] to-gray-2 sm:flex sm:items-center sm:justify-center sm:p-4">
      <div className="w-full bg-white sm:max-w-lg sm:rounded-[10px] sm:border sm:border-stroke sm:shadow-1">
        <div className="h-2 bg-[#F35C2B] sm:rounded-t-[10px]" />
        <form action={action} className="space-y-5 p-6.5 sm:p-7.5">
          <h1 className="text-heading-6 font-bold text-dark">
            Pendaftaran {tipe === "tutor" ? "Tutor" : "Siswa"}
          </h1>

          {/* honeypot */}
          <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" />

          <InputGroup label={tipe === "tutor" ? "Nama Lengkap" : "Nama Siswa"} name="nama" type="text" placeholder="Nama lengkap" required />
          <InputGroup label="Alamat" name="alamat" type="text" placeholder="Alamat" />

          {tipe === "tutor" ? (
            <>
              <PhoneInputGroup label="No HP (WhatsApp)" name="noHp" required />
              <InputGroup label="Jenjang / Mapel" name="jenjang" type="text" placeholder="Misal: SD, Matematika" />
            </>
          ) : (
            <>
              <InputGroup label="Sekolah" name="sekolah" type="text" placeholder="Nama sekolah" />
              <InputGroup label="Kelas" name="kelas" type="text" placeholder="Misal: 5 SD / 8 SMP" />
              <InputGroup label="Nama Orang Tua" name="namaOrtu" type="text" placeholder="Nama orang tua" />
              <PhoneInputGroup label="No HP Orang Tua (WhatsApp)" name="noHp" required />
              <InputGroup label="Kendala Belajar" name="notes" type="text" placeholder="Opsional" />
            </>
          )}

          <SubmitButton className="w-full rounded-lg bg-[#F35C2B] px-6 py-3 font-medium text-white hover:bg-[#d94e21] disabled:opacity-60">
            Kirim
          </SubmitButton>
        </form>
      </div>
    </div>
  );
}