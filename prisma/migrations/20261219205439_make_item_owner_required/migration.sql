/*
  Warnings:

  - Made the column `ownerId` on table `item` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE `item` DROP FOREIGN KEY `Item_ownerId_fkey`;

-- DropIndex
DROP INDEX `Item_ownerId_fkey` ON `item`;

-- AlterTable
ALTER TABLE `item` MODIFY `ownerId` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `Item` ADD CONSTRAINT `Item_ownerId_fkey` FOREIGN KEY (`ownerId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
