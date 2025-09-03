/*
  Warnings:

  - You are about to drop the column `vu` on the `notification` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX `Materiel_idCategorie_fkey` ON `materiel`;

-- DropIndex
DROP INDEX `Materiel_idEmploye_fkey` ON `materiel`;

-- AlterTable
ALTER TABLE `notification` DROP COLUMN `vu`,
    ADD COLUMN `lu` BOOLEAN NOT NULL DEFAULT false;

-- AddForeignKey
ALTER TABLE `Materiel` ADD CONSTRAINT `Materiel_idEmploye_fkey` FOREIGN KEY (`idEmploye`) REFERENCES `Employee`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Materiel` ADD CONSTRAINT `Materiel_idCategorie_fkey` FOREIGN KEY (`idCategorie`) REFERENCES `Categorie`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
