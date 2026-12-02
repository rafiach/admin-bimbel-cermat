"use server";

import { db } from "@/lib/db";
import { revalidatePath } from "next/cache"

export async function acceptPendaftaran(formData: FormData){
    const id = formData.get("id") as string;
    const p = await db.pendaftaran.findUnique({where:{id}});
    if (!p || p.status !== "baru") return;

    if (p.tipe == "tutor"){
        await db.$transaction([
            db.tutor.create({
                data: { nama: p.nama, alamat: p.alamat, jenjang: p.jenjang, noHp: p.noHp, status: "aktif"},
            }),
            db.pendaftaran.update({ where: {id}, data: {status: "disetujui"}}),  
        ]);
    } else {
        await db.$transaction([
            db.siswa.create({
                data: {
                    nama: p.nama,
                    alamat: p.alamat,
                    sekolah: p.sekolah,
                    kelas: p.kelas,
                    namaOrtu: p.namaOrtu,
                    noHpOrtu: p.noHp,
                    notes: p.notes,
                    status: "nonaktif",
                },
            }),
            db.pendaftaran.update({ where: {id}, data:{ status: "disetujui"}})
        ]);
    }
    revalidatePath("/", "layout");
}

export async function declinePendaftaran(formData:FormData) {
    const id = formData.get("id") as string;
    await db.pendaftaran.update({ where: {id}, data: {status: "ditolak"}});
    revalidatePath("/", "layout");
}