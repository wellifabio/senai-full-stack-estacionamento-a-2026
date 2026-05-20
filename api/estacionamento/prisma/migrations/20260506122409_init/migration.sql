-- DropForeignKey
ALTER TABLE `estadia` DROP FOREIGN KEY `estadia_placa_fkey`;

-- AddForeignKey
ALTER TABLE `Estadia` ADD CONSTRAINT `Estadia_placa_fkey` FOREIGN KEY (`placa`) REFERENCES `Automovel`(`placa`) ON DELETE RESTRICT ON UPDATE CASCADE;
