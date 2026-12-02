-- AlterTable
ALTER TABLE "laporan_bulanan" ALTER COLUMN "share_token" SET DEFAULT (replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', ''));

-- AlterTable
ALTER TABLE "laporan_kelompok" ALTER COLUMN "share_token" SET DEFAULT (replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', ''));

-- CreateTable
CREATE TABLE "laporan_tambahan_waktu" (
    "id" TEXT NOT NULL,
    "laporan_id" TEXT NOT NULL,
    "keterangan" TEXT NOT NULL,
    "menit" INTEGER NOT NULL,
    "tagihan_ortu" INTEGER NOT NULL DEFAULT 0,
    "fee_tutor" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "laporan_tambahan_waktu_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "laporan_tambahan_waktu_kelompok" (
    "id" TEXT NOT NULL,
    "laporan_kelompok_id" TEXT NOT NULL,
    "keterangan" TEXT NOT NULL,
    "menit" INTEGER NOT NULL,
    "tagihan_ortu" INTEGER NOT NULL DEFAULT 0,
    "fee_tutor" INTEGER NOT NULL DEFAULT 0,

    CONSTRAINT "laporan_tambahan_waktu_kelompok_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "laporan_tambahan_waktu" ADD CONSTRAINT "laporan_tambahan_waktu_laporan_id_fkey" FOREIGN KEY ("laporan_id") REFERENCES "laporan_bulanan"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "laporan_tambahan_waktu_kelompok" ADD CONSTRAINT "laporan_tambahan_waktu_kelompok_laporan_kelompok_id_fkey" FOREIGN KEY ("laporan_kelompok_id") REFERENCES "laporan_kelompok"("id") ON DELETE CASCADE ON UPDATE CASCADE;
