-- AlterTable
ALTER TABLE "laporan_bulanan" ALTER COLUMN "share_token" SET DEFAULT (replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', ''));

-- AlterTable
ALTER TABLE "laporan_kelompok" ALTER COLUMN "share_token" SET DEFAULT (replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', ''));

-- CreateTable
CREATE TABLE "pendaftaran" (
    "id" TEXT NOT NULL,
    "tipe" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "no_hp" TEXT,
    "alamat" TEXT,
    "jenjang" TEXT,
    "sekolah" TEXT,
    "kelas" TEXT,
    "nama_ortu" TEXT,
    "notes" TEXT,
    "status" TEXT NOT NULL DEFAULT 'baru',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "pendaftaran_pkey" PRIMARY KEY ("id")
);
