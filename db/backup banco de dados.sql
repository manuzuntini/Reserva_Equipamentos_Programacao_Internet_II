-- --------------------------------------------------------
-- Servidor:                     127.0.0.1
-- Versão do servidor:           11.7.2-MariaDB - mariadb.org binary distribution
-- OS do Servidor:               Win64
-- HeidiSQL Versão:              12.10.0.7000
-- --------------------------------------------------------

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

-- Copiando dados para a tabela reserva_equipamentos.equipamento: ~30 rows (aproximadamente)
INSERT INTO `equipamento` (`id`, `nome`, `categoria`, `numero_serie`, `status`, `observacoes`, `criado_em`, `atualizado_em`) VALUES
	('9a5d2a1c-a244-11f0-9083-a463a14c9df2', 'Câmera DSLR Canon T7i', 'Equipamentos', 'SN0001', 'disponível', 'Kit com bateria e carregador', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d31e8-a244-11f0-9083-a463a14c9df2', 'Câmera Mirrorless Sony a6400', 'Equipamentos', 'SN0002', 'disponível', 'Lente 16-50mm inclusa', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d32db-a244-11f0-9083-a463a14c9df2', 'GoPro Hero 11', 'Equipamentos', 'SN0003', 'disponível', 'Case estanque', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d3352-a244-11f0-9083-a463a14c9df2', 'Microfone Shotgun Rode NTG2', 'Áudio', 'SN0004', 'disponível', 'Phantom power ou pilha AA', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d33aa-a244-11f0-9083-a463a14c9df2', 'Microfone Lapela Boya BY-M1', 'Áudio', 'SN0005', 'disponível', 'Cabo 6m TRRS', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d33f9-a244-11f0-9083-a463a14c9df2', 'Gravador Zoom H4n Pro', 'Áudio', 'SN0006', 'disponível', 'Cartão SD não incluso', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d346a-a244-11f0-9083-a463a14c9df2', 'Tripé Manfrotto Compact', 'Suporte', 'SN0007', 'disponível', 'Altura máx. 1,6m', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d34a1-a244-11f0-9083-a463a14c9df2', 'Iluminador LED Amaran 100d', 'Iluminação', 'SN0008', 'disponível', 'Ruído baixo', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d34d6-a244-11f0-9083-a463a14c9df2', 'Softbox 60x60cm', 'Iluminação', 'SN0009', 'disponível', 'Montagem Bowens', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d350c-a244-11f0-9083-a463a14c9df2', 'Lente Canon 50mm f/1.8', 'Lentes', 'SN0010', 'disponível', 'Montura EF', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d3540-a244-11f0-9083-a463a14c9df2', 'Projetor Epson X39', 'Projetores', 'SN0011', 'disponível', 'HDMI e VGA', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d3576-a244-11f0-9083-a463a14c9df2', 'Notebook Dell Inspiron i7', 'Computadores', 'SN0012', 'disponível', '16GB RAM, 512GB SSD', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d35a8-a244-11f0-9083-a463a14c9df2', 'Notebook Lenovo ThinkPad T14', 'Computadores', 'SN0013', 'reservado', 'Ryzen 7, 16GB RAM', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d35e2-a244-11f0-9083-a463a14c9df2', 'Tablet Apple iPad 10.2', 'Tablets', 'SN0014', 'disponível', 'Suporte a Apple Pencil 1', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d3621-a244-11f0-9083-a463a14c9df2', 'Power Bank 20000mAh', 'Energia', 'SN0015', 'disponível', '2x USB-A + 1x USB-C', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d3655-a244-11f0-9083-a463a14c9df2', 'Cartão SD 128GB', 'Armazenamento', 'SN0016', 'disponível', 'UHS-I U3 V30', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d368b-a244-11f0-9083-a463a14c9df2', 'HD Externo 2TB', 'Armazenamento', 'SN0017', 'reservado', 'USB 3.1, 2,5"', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d36d1-a244-11f0-9083-a463a14c9df2', 'Placa de Captura Elgato HD60 S', 'Captura', 'SN0018', 'disponível', 'Entrada HDMI 1080p60', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d370c-a244-11f0-9083-a463a14c9df2', 'Gimbal DJI Ronin-SC', 'Estabilizadores', 'SN0019', 'disponível', 'Payload até 2kg', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d3740-a244-11f0-9083-a463a14c9df2', 'Drone DJI Mini 3', 'Drones', 'SN0020', 'reservado', 'Com bateria extra', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d3775-a244-11f0-9083-a463a14c9df2', 'Headset Logitech H390', 'Áudio', 'SN0021', 'disponível', 'USB, NC básico', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d37a9-a244-11f0-9083-a463a14c9df2', 'Switch Gigabit 8 portas', 'Rede', 'SN0022', 'disponível', 'Gerenciável via web', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d37e0-a244-11f0-9083-a463a14c9df2', 'Roteador TP-Link Archer C6', 'Rede', 'SN0023', 'disponível', 'Dual-band AC1200', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d3816-a244-11f0-9083-a463a14c9df2', 'Monitor LG 27UL500 27"', 'Monitores', 'SN0024', 'disponível', '4K UHD IPS', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d384e-a244-11f0-9083-a463a14c9df2', 'Cabo HDMI 5m', 'Cabos', 'SN0025', 'disponível', 'High Speed com Ethernet', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d3886-a244-11f0-9083-a463a14c9df2', 'Câmera PTZ Logitech PTZ Pro 2', 'Equipamentos', 'SN0026', 'reservado', 'Controle remoto incluso', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d38c2-a244-11f0-9083-a463a14c9df2', 'Mesa de Som Behringer Q802USB', 'Áudio', 'SN0027', 'disponível', '2 pré-amps + USB', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d38fe-a244-11f0-9083-a463a14c9df2', 'Interface Focusrite Scarlett 2i2', 'Áudio', 'SN0028', 'disponível', '2 entradas combo', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d393b-a244-11f0-9083-a463a14c9df2', 'Ring Light 18"', 'Iluminação', 'SN0029', 'disponível', 'Dimmer e temp. de cor', '2025-10-05 23:38:23', '2025-10-05 23:38:23'),
	('9a5d3971-a244-11f0-9083-a463a14c9df2', 'Impressora 3D Creality Ender 3', 'Impressoras 3D', 'SN0030', 'disponível', 'Área 220x220x250mm', '2025-10-05 23:38:23', '2025-10-05 23:38:23');

/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;
