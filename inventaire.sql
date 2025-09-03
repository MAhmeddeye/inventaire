-- phpMyAdmin SQL Dump
-- version 5.2.0
-- https://www.phpmyadmin.net/
--
-- Hôte : 127.0.0.1:3306
-- Généré le : mer. 03 sep. 2025 à 12:33
-- Version du serveur : 8.0.32
-- Version de PHP : 8.0.13

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de données : `inventaire`
--

-- --------------------------------------------------------

--
-- Structure de la table `categorie`
--

DROP TABLE IF EXISTS `categorie`;
CREATE TABLE IF NOT EXISTS `categorie` (
  `id` int NOT NULL AUTO_INCREMENT,
  `libele` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`)
) ENGINE=MyISAM AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `categorie`
--

INSERT INTO `categorie` (`id`, `libele`) VALUES
(1, 'Ordinateurs'),
(2, 'Ecran'),
(3, 'Imprimantes');

-- --------------------------------------------------------

--
-- Structure de la table `employee`
--

DROP TABLE IF EXISTS `employee`;
CREATE TABLE IF NOT EXISTS `employee` (
  `id` int NOT NULL AUTO_INCREMENT,
  `nom` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `prenom` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `poste` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `Employee_email_key` (`email`)
) ENGINE=MyISAM AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `employee`
--

INSERT INTO `employee` (`id`, `nom`, `prenom`, `email`, `poste`) VALUES
(5, 'emp1', 'emp 1', 'emp1@inter.mr', 'Technicien'),
(6, 'emp2', 'emp 2', 'emp2@inter.mr', 'RH'),
(7, 'emp3', 'emp 3', 'emp3@inter.mr', 'Manager'),
(8, 'emp4', 'emp 4', 'emp4@inter.mr', 'Technicien');

-- --------------------------------------------------------

--
-- Structure de la table `materiel`
--

DROP TABLE IF EXISTS `materiel`;
CREATE TABLE IF NOT EXISTS `materiel` (
  `id` int NOT NULL AUTO_INCREMENT,
  `reference` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `designation` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `etat` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `disponibilite` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `dateAchat` datetime(3) DEFAULT NULL,
  `dateAffectation` datetime(3) DEFAULT NULL,
  `dateRetour` datetime(3) DEFAULT NULL,
  `idEmploye` int DEFAULT NULL,
  `idCategorie` int NOT NULL,
  PRIMARY KEY (`id`),
  KEY `Materiel_idEmploye_fkey` (`idEmploye`),
  KEY `Materiel_idCategorie_fkey` (`idCategorie`)
) ENGINE=MyISAM AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `materiel`
--

INSERT INTO `materiel` (`id`, `reference`, `designation`, `etat`, `disponibilite`, `dateAchat`, `dateAffectation`, `dateRetour`, `idEmploye`, `idCategorie`) VALUES
(3, 'imprimante1', 'imprimante 1', 'en bonne état', 'affecté', '2025-08-03 00:00:00.000', '2025-09-02 14:59:30.756', NULL, 5, 3),
(6, 'ecran1', 'ecran 1', 'en bonne état', 'disponible', '2025-08-14 00:00:00.000', '2025-08-28 14:59:29.951', NULL, NULL, 2),
(7, 'ordinateur1', 'ordinateur 1', 'en répartition', 'affecté', '2025-08-12 00:00:00.000', '2025-09-02 15:21:20.764', NULL, 5, 1),
(8, 'ordinateur2', 'ordinateur 2', 'en panne', 'disponible', '2025-08-11 00:00:00.000', '2025-08-29 11:49:53.927', NULL, NULL, 1),
(10, 'ordinateur3', 'ordinateur 3', 'en bonne état', 'disponible', '2025-08-13 00:00:00.000', '2025-09-02 13:28:40.683', NULL, NULL, 1),
(11, 'imprimante2', 'imprimante 2', 'en panne', 'affecté', '2025-08-14 00:00:00.000', '2025-09-03 12:32:30.881', NULL, 6, 3),
(14, 'ecran2', 'ecran 2', 'en bonne état', 'disponible', '2025-09-02 00:00:00.000', NULL, NULL, NULL, 2),
(15, 'ecran3', 'ecran 3', 'en bonne état', 'disponible', '2025-09-01 00:00:00.000', NULL, NULL, NULL, 2),
(16, 'imprimante3', 'imprimante 3', 'en bonne état', 'affecté', '2025-09-02 15:39:27.000', '2025-09-02 15:42:12.904', NULL, 7, 3),
(17, 'imprimante4', 'imprimante 4', 'en bonne état', 'disponible', '2025-09-03 00:00:00.000', NULL, NULL, NULL, 3),
(18, 'ordinateur4', 'ordinateur 4', 'en bonne état', 'disponible', '2025-09-01 00:00:00.000', NULL, NULL, NULL, 1),
(19, 'ordinateur5', 'ordinateur 5', 'en bonne état', 'disponible', '2025-09-02 00:00:00.000', NULL, NULL, NULL, 1),
(20, 'ecran4', 'ecran 4', 'en bonne état', 'disponible', '2025-09-01 00:00:00.000', NULL, NULL, NULL, 2),
(21, 'ecran5', 'ecran 5', 'en bonne état', 'disponible', '2025-08-28 00:00:00.000', NULL, NULL, NULL, 2),
(22, 'imprimante5', 'imprimante 5', 'en bonne état', 'disponible', '2025-09-02 00:00:00.000', NULL, NULL, NULL, 3),
(23, 'imprimante6', 'imprimante 6', 'en bonne état', 'disponible', '2025-09-04 00:00:00.000', NULL, NULL, NULL, 3),
(24, 'imprimante7', 'imprimante 7', 'en bonne état', 'disponible', '2025-08-19 00:00:00.000', NULL, NULL, NULL, 3),
(25, 'ecran 6', 'ecran 6', 'en bonne état', 'disponible', '2025-09-01 00:00:00.000', NULL, NULL, NULL, 2),
(26, 'ecran 7', 'ecran 7', 'en bonne état', 'disponible', '2025-09-03 00:00:00.000', NULL, NULL, NULL, 2),
(27, 'ordinateur 6', 'ordinateur 6', 'en bonne état', 'disponible', '2025-09-01 00:00:00.000', NULL, NULL, NULL, 1),
(28, 'ordinateur 7', 'ordinateur 7', 'en bonne état', 'disponible', '2025-09-06 00:00:00.000', NULL, NULL, NULL, 1);

-- --------------------------------------------------------

--
-- Structure de la table `notification`
--

DROP TABLE IF EXISTS `notification`;
CREATE TABLE IF NOT EXISTS `notification` (
  `id` int NOT NULL AUTO_INCREMENT,
  `message` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `type` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) DEFAULT CURRENT_TIMESTAMP(3),
  `lu` tinyint(1) NOT NULL DEFAULT '0',
  `idCategorie` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `Notification_idCategorie_fkey` (`idCategorie`)
) ENGINE=MyISAM AUTO_INCREMENT=29 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `notification`
--

INSERT INTO `notification` (`id`, `message`, `type`, `createdAt`, `lu`, `idCategorie`) VALUES
(27, '⚠️ Attention : la catégorie Imprimantes a un stock disponible inférieur à 5.', 'stock_critique', '2025-09-02 15:42:12.914', 0, 3),
(28, '⚠️ Le matériel imprimante2 en panne a été affecté à emp2', 'materiel_panne', '2025-09-03 12:32:31.050', 0, NULL);

-- --------------------------------------------------------

--
-- Structure de la table `_prisma_migrations`
--

DROP TABLE IF EXISTS `_prisma_migrations`;
CREATE TABLE IF NOT EXISTS `_prisma_migrations` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `logs` text COLLATE utf8mb4_unicode_ci,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` int UNSIGNED NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`)
) ENGINE=MyISAM DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Déchargement des données de la table `_prisma_migrations`
--

INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('b8050592-8ec2-4a79-91c8-c37a07c29103', 'f42dbcbad3c732e5cfb0c45103911b55177c8129936f6606c5069acfbd2782e5', '2025-07-31 14:28:03.094', '20250731142801_init', NULL, NULL, '2025-07-31 14:28:01.913', 1),
('36061255-2263-4a6f-89d3-68064f38d329', 'a74d71efcabb7ff81d77842b411480912005cfea4870b6e89b2c384acd4e7b6b', '2025-08-04 13:54:35.360', '20250804135434_make_date_nullable', NULL, NULL, '2025-08-04 13:54:34.122', 1),
('6625cf54-76e4-444c-81f1-a2dcbf63fefb', '7ad6275c4f11e292a4bb9a46722b63b21fb33e9ca47b4a43d3ea81d2341ca156', '2025-08-07 12:38:04.394', '20250807123803_mise_a_jour_materiel', NULL, NULL, '2025-08-07 12:38:03.381', 1),
('342e85d5-b2c7-4463-992b-b9dc5ae1741f', '0fb352a28e2324d28df20851f35311e57d63a0b35f5120b81f6fedc305c8f5e4', '2025-09-02 10:19:59.294', '20250815094733_initial', NULL, NULL, '2025-09-02 10:19:57.314', 1),
('9049f306-57e4-4283-b063-c26b63ad9ccc', '0fb352a28e2324d28df20851f35311e57d63a0b35f5120b81f6fedc305c8f5e4', '2025-09-02 10:20:01.135', '20250815181743_second_migration', NULL, NULL, '2025-09-02 10:19:59.295', 1),
('b485109e-12e7-4f97-89a1-9b0219a477ab', '2231b379cd48dfce0231c3488aade358bf3833584df121e8b3118a9e7cc37c37', '2025-09-02 10:20:16.535', '20250902102014_add_notification_model', NULL, NULL, '2025-09-02 10:20:14.616', 1),
('e898a08c-c2ca-4258-8773-e09a40dd38c6', '6617d0fa864569ba08a4d1886b21f359b3d4e44065ade9c8caf61076714d2ab5', '2025-09-02 10:38:50.994', '20250902103848_edit_notification_model', NULL, NULL, '2025-09-02 10:38:48.784', 1),
('b0171e2a-53e7-4081-a12a-964860d8279f', '28b1f0ae4701a3c2a008ee78b027a2185ec83b9389763f73ebdbbfd46041113f', '2025-09-02 12:26:34.923', '20250902122631_edit_notification_model', NULL, NULL, '2025-09-02 12:26:31.817', 1);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
