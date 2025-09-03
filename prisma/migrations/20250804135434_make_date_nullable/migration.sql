-- DropIndex
DROP INDEX `Materiel_idCategorie_fkey` ON `materiel`;

-- DropIndex
DROP INDEX `Materiel_idEmploye_fkey` ON `materiel`;

-- AlterTable
ALTER TABLE `materiel` MODIFY `dateAffectation` DATETIME(3) NULL,
    MODIFY `dateRetour` DATETIME(3) NULL;

-- AddForeignKey
ALTER TABLE `Materiel` ADD CONSTRAINT `Materiel_idEmploye_fkey` FOREIGN KEY (`idEmploye`) REFERENCES `Employee`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Materiel` ADD CONSTRAINT `Materiel_idCategorie_fkey` FOREIGN KEY (`idCategorie`) REFERENCES `Categorie`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
