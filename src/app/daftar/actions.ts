"use server";

import { db } from "@/lib/db";
import { combinePhone } from "@/lib/phone";
import { redirect } from "next/navigation";

export async function kirimPendaftaran(tipe: "tutor" | "siswa", formData: FormData) {
  // honeypot: bot biasanya ngisi field tersembunyi ini
  if (formData.get("website")) redirect("/daftar/sukses");

  const str = (k: string) => String(formData.get(k) ?? "").trim().slice(0, 200) || null;
  const nama = str("nama");
  if (!nama) throw new Error("Nama wajib diisi");

  await db.pendaftaran.create({
    data: {
      tipe,
      nama,
      noHp: combinePhone(
        formData.get("noHp_kode") as string,
        formData.get("noHp_nomor") as string,
      ),
      alamat: str("alamat"),
      jenjang: tipe === "tutor" ? str("jenjang") : null,
      sekolah: tipe === "siswa" ? str("sekolah") : null,
      kelas: tipe === "siswa" ? str("kelas") : null,
      namaOrtu: tipe === "siswa" ? str("namaOrtu") : null,
      notes: tipe === "siswa" ? str("notes") : null,
    },
  });

  redirect("/daftar/sukses");
}