import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { ConfirmButton } from "@/components/FormElements/confirm-button";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { db } from "@/lib/db";
import { formatPhoneDisplay, waLink } from "@/lib/phone";
import { cn } from "@/lib/utils";
import { Check, Loader2, X } from "lucide-react";
import { acceptPendaftaran, declinePendaftaran } from "./actions";

export const dynamic = "force-dynamic";
export const metadata = { title: "Pendaftaran Masuk" };

export default async function PendaftaranPage() {
  const list = await db.pendaftaran.findMany({
    where: { status: "baru" },
    orderBy: { createdAt: "desc" },
  });
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "";

  return (
    <>
      <Breadcrumb pageName="Pendaftaran Masuk" />

      <div className="mb-4 rounded-lg border border-[#FFA70B]/30 bg-[#FFA70B]/5 px-4 py-3 text-sm text-dark dark:text-white">
        Link yang dibagikan: tutor → <code className="font-medium">{appUrl}/daftar/tutor</code> · ortu →{" "}
        <code className="font-medium">{appUrl}/daftar/siswa</code>
      </div>

      <div className="rounded-[10px] border border-stroke bg-white p-4 shadow-1 dark:border-dark-3 dark:bg-gray-dark dark:shadow-card sm:p-7.5">
        <h4 className="mb-5 text-body-2xlg font-bold text-dark dark:text-white">
          Pendaftar Baru ({list.length})
        </h4>

        <Table className="min-w-[900px]">
          <TableHeader>
            <TableRow className="border-none bg-[#F7F9FC] dark:bg-dark-2 [&>th]:py-4 [&>th]:text-base [&>th]:text-dark [&>th]:dark:text-white">
              <TableHead className="xl:pl-7.5">Tipe</TableHead>
              <TableHead>Nama</TableHead>
              <TableHead>No HP</TableHead>
              <TableHead>Detail</TableHead>
              <TableHead>Masuk</TableHead>
              <TableHead className="text-right xl:pr-7.5">Aksi</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {list.map((p) => (
              <TableRow key={p.id} className="border-[#eee] dark:border-dark-3">
                <TableCell className="xl:pl-7.5">
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-sm font-medium capitalize",
                      p.tipe === "tutor" ? "bg-[#3B82F6]/10 text-[#3B82F6]" : "bg-[#F35C2B]/10 text-[#F35C2B]",
                    )}
                  >
                    {p.tipe}
                  </span>
                </TableCell>
                <TableCell className="text-dark dark:text-white">{p.nama}</TableCell>
                <TableCell>
                  {waLink(p.noHp) ? (
                    <a href={waLink(p.noHp)!} target="_blank" className="text-primary hover:underline">
                      {formatPhoneDisplay(p.noHp)}
                    </a>
                  ) : (
                    "-"
                  )}
                </TableCell>
                <TableCell className="text-sm text-dark dark:text-white">
                  {p.tipe === "tutor" ? (
                    <>{p.jenjang || "-"} · {p.alamat || "-"}</>
                  ) : (
                    <>
                      {p.sekolah || "-"} {p.kelas && `· ${p.kelas}`}
                      <br />
                      Ortu: {p.namaOrtu || "-"}
                      {p.notes && <><br />Kendala: {p.notes}</>}
                    </>
                  )}
                </TableCell>
                <TableCell className="text-sm text-dark-6">
                  {p.createdAt.toLocaleDateString("id-ID")}
                </TableCell>
                <TableCell className="xl:pr-7.5">
                  <div className="flex items-center justify-end gap-1.5">
                    <form action={acceptPendaftaran}>
                      <input type="hidden" name="id" value={p.id} />
                      <ConfirmButton
                        variant="brand"
                        title="Setujui Pendaftaran?"
                        message={`Data ${p.nama} akan dimasukkan ke Data ${p.tipe === "tutor" ? "Tutor" : "Siswa"}.`}
                        confirmLabel="Ya, Setujui"
                        icon={<Check className="size-4.5" />}
                        pendingIcon={<Loader2 className="size-4.5 animate-spin" />}
                        className="rounded-md p-2 text-gray-500 hover:bg-green/10 hover:text-green"
                      />
                    </form>
                    <form action={declinePendaftaran}>
                      <input type="hidden" name="id" value={p.id} />
                      <ConfirmButton
                        variant="danger"
                        title="Tolak Pendaftaran?"
                        message={`Yakin mau tolak pendaftaran ${p.nama}?`}
                        confirmLabel="Ya, Tolak"
                        icon={<X className="size-4.5" />}
                        pendingIcon={<Loader2 className="size-4.5 animate-spin" />}
                        className="rounded-md p-2 text-gray-500 hover:bg-red/10 hover:text-red"
                      />
                    </form>
                  </div>
                </TableCell>
              </TableRow>
            ))}

            {list.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-6 text-center text-dark-6">
                  Belum ada pendaftar baru.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </>
  );
}