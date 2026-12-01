/*
  Warnings:

  - You are about to drop the column `fee_izin_ortu` on the `pengaturan` table. All the data in the column will be lost.
  - You are about to drop the column `fee_izin_tutor` on the `pengaturan` table. All the data in the column will be lost.
  - Added the required column `fee_izin` to the `pengaturan` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "laporan_bulanan" ALTER COLUMN "share_token" SET DEFAULT (replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', ''));

-- AlterTable
ALTER TABLE "laporan_kelompok" ALTER COLUMN "share_token" SET DEFAULT (replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', ''));

-- AlterTable
ALTER TABLE "pengaturan" RENAME COLUMN "fee_izin_ortu" TO "fee_izin";
ALTER TABLE "pengaturan" DROP COLUMN "fee_izin_tutor";
