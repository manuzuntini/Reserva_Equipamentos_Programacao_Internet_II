-- MariaDB schema completo
CREATE DATABASE IF NOT EXISTS reserva_equipamentos CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE reserva_equipamentos;

-- Usuários (opcional, para reservas)
CREATE TABLE IF NOT EXISTS usuario (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nome VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Equipamentos
CREATE TABLE IF NOT EXISTS equipamento (
  id CHAR(36) PRIMARY KEY,          -- UUID
  nome VARCHAR(120) NOT NULL,
  categoria VARCHAR(80) NOT NULL,
  numero_serie VARCHAR(120) NULL,
  status ENUM('disponível', 'reservado') NOT NULL DEFAULT 'disponível',
  observacoes TEXT NULL,
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Reservas
CREATE TABLE IF NOT EXISTS reserva (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  equipamento_id CHAR(36) NOT NULL,
  usuario_id BIGINT UNSIGNED NOT NULL,
  inicio DATETIME NOT NULL,
  fim DATETIME NOT NULL,
  status ENUM('ativa', 'concluída', 'cancelada') NOT NULL DEFAULT 'ativa',
  criado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  atualizado_em TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_reserva_equip FOREIGN KEY (equipamento_id) REFERENCES equipamento(id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  CONSTRAINT fk_reserva_usuario FOREIGN KEY (usuario_id) REFERENCES usuario(id)
    ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

-- Índices
CREATE INDEX idx_equipamento_status ON equipamento (status);
CREATE INDEX idx_reserva_equipamento ON reserva (equipamento_id);
CREATE INDEX idx_reserva_periodo ON reserva (inicio, fim);
CREATE INDEX idx_reserva_status ON reserva (status);

-- View auxiliar (disponibilidade por equipamento)
CREATE OR REPLACE VIEW v_reservas_ativas AS
SELECT r.*, e.nome AS equipamento_nome, u.nome AS usuario_nome
FROM reserva r
JOIN equipamento e ON e.id = r.equipamento_id
JOIN usuario u ON u.id = r.usuario_id
WHERE r.status = 'ativa';
