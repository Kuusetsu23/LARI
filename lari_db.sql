-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 28, 2025 at 08:00 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `lari_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `adminlog`
--

CREATE TABLE `adminlog` (
  `log_id` int(11) NOT NULL,
  `admin_id` int(11) DEFAULT NULL,
  `action` varchar(255) NOT NULL,
  `details` text DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `admin_id` int(11) NOT NULL,
  `username` varchar(50) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`admin_id`, `username`, `password_hash`, `created_at`) VALUES
(1, 'admin', '$2b$10$mOSH0uFoZ2M7K0m53pRuHO/JFdrifk2xbvy9zmGY8T85J/JJlGot2', '2025-10-08 16:39:32');

-- --------------------------------------------------------

--
-- Table structure for table `evakuasi`
--

CREATE TABLE `evakuasi` (
  `rute_id` int(11) NOT NULL,
  `shelter_id` int(11) DEFAULT NULL,
  `path` geometry NOT NULL,
  `distance_m` float DEFAULT NULL,
  `duration_min` float DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jalan`
--

CREATE TABLE `jalan` (
  `jalan_id` int(11) NOT NULL,
  `name` varchar(100) DEFAULT NULL,
  `length_m` float DEFAULT NULL,
  `tipe_jalan` enum('arteri','kolektor','lokal') DEFAULT NULL,
  `geometry` geometry NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `saved_points`
--

CREATE TABLE `saved_points` (
  `id` int(11) NOT NULL,
  `nama_tempat` varchar(255) NOT NULL,
  `latitude` decimal(10,8) NOT NULL,
  `longitude` decimal(11,8) NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `shelters`
--

CREATE TABLE `shelters` (
  `shelter_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `latitude` decimal(10,8) NOT NULL,
  `longitude` decimal(11,8) NOT NULL,
  `address` text DEFAULT NULL,
  `capacity` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `shelters`
--

INSERT INTO `shelters` (`shelter_id`, `name`, `latitude`, `longitude`, `address`, `capacity`) VALUES
(2, 'Masjid Agung Darussalam Palu', -0.89306000, 119.87639000, 'Jl. Jaelangkara, Lolu Utara', 1000),
(3, 'Lapangan Vatulemo', -0.90056000, 119.87056000, 'Jl. Balai Kota, Tatura Utara', 2000),
(4, 'Bandara', -0.91865500, 119.90601300, 'jl.dr abdurahman saleh', 5000);

-- --------------------------------------------------------

--
-- Table structure for table `titik_survei`
--

CREATE TABLE `titik_survei` (
  `id` int(11) NOT NULL,
  `survey_timestamp` datetime DEFAULT NULL,
  `latitude` decimal(10,8) NOT NULL,
  `longitude` decimal(11,8) NOT NULL,
  `nama_tempat` varchar(255) DEFAULT NULL,
  `foto_url` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `titik_survei`
--

INSERT INTO `titik_survei` (`id`, `survey_timestamp`, `latitude`, `longitude`, `nama_tempat`, `foto_url`) VALUES
(1, '2025-09-02 17:28:05', -0.90839100, 119.86337200, '(TEST) Jl. Kalora', 'https://drive.google.com/uc?export=view&id=1JfnjS0SVMFKk6BN5l0uDPE4P5MoU4Z2v'),
(2, '2025-09-06 16:34:23', -0.88680920, 119.84669450, 'Jl. Marjun Habi', 'https://drive.google.com/uc?export=view&id=1mYovboQs_8Oo9kI2uN4M3igjnwjURQN2'),
(3, '2025-09-06 16:41:52', -0.88487920, 119.84366030, 'Jl. Samudera 2', 'https://drive.google.com/uc?export=view&id=1o5SZkzeYdbkdGvSpMhf-0zRsPAzVKm3M'),
(4, '2025-09-06 16:45:52', -0.88799260, 119.84175090, 'Jl. Lasoso', 'https://drive.google.com/uc?export=view&id=1nWUH1liyHW9u18ZMNyfUzngmK4YsOYo0'),
(5, '2025-09-06 16:53:25', -0.88340380, 119.83668820, 'Jl. munif rahman', 'https://drive.google.com/uc?export=view&id=1VmtdVqwUHPG57aY-ZypabpvuhNIHZvcX'),
(6, '2025-09-06 16:54:01', -0.88300090, 119.83680790, 'Jl. munif rahman', 'https://drive.google.com/uc?export=view&id=1HtYcD9_ZmnEb67YWP7kP8GFYjG4KFbbk'),
(7, '2025-09-06 16:58:10', -0.88574780, 119.83542730, 'Jl. munif rahman', 'https://drive.google.com/uc?export=view&id=1BXsRI731z9mGJgPlKjLArnPPadVxqOVk'),
(8, '2025-09-06 17:01:49', -0.87968240, 119.83673650, 'Jl. munif rahman (perempatan lampu merah)', 'IMG_8064 - anditenri Besse.jpeg'),
(9, '2025-09-06 17:07:17', -0.87655600, 119.83540580, 'Jl. malonda', 'https://drive.google.com/uc?export=view&id=1O6JMeIbdlOWEKmbH3ab3v1F5Ot8tul-Z'),
(10, '2025-09-06 17:10:46', -0.87424550, 119.83442780, 'Jl Sultan Alauddin', 'https://drive.google.com/uc?export=view&id=1MKvYPxdE1ligKQrHpHi4Q3vLr7suKmxe'),
(11, '2025-09-06 17:17:10', -0.87072150, 119.83287980, 'Jl. silae', 'https://drive.google.com/uc?export=view&id=1H8n5cbJV_z7sxTWxOJeb41co5O-NYw6N'),
(12, '2025-09-06 17:25:14', -0.89211260, 119.85526350, 'Jl. Tompi', 'https://drive.google.com/uc?export=view&id=1CvER4LguEfftl1QkYh1PjFJ6kcKKcXti'),
(13, '2025-09-06 17:26:59', -0.89340800, 119.85459060, 'Jl. Bantilan', 'https://drive.google.com/uc?export=view&id=14sZTaX52wIpyBeHbDkHmeviIO699Arzy'),
(14, '2025-09-06 17:29:38', -0.89291450, 119.85178100, 'Jl. Wr. Supratman', 'https://drive.google.com/uc?export=view&id=1rJRmsiNZWg2ZupMFCEg0bFJdd402TXhZ'),
(15, '2025-09-06 17:32:29', -0.89078410, 119.85305610, 'Jl. Wr. Supratman', 'https://drive.google.com/uc?export=view&id=1jcJLjaPhcwml64PQMAUAKTc27oVKP6Ze'),
(16, '2025-09-06 17:36:15', -0.88785950, 119.84827100, 'Jl. Mokolembake', 'https://drive.google.com/uc?export=view&id=1x2KDUBWLIVUTHMla9GATvpBGmFdB5i3O'),
(17, '2025-09-07 15:02:09', -0.88842700, 119.86710300, 'Jl. DR. Suharso', 'https://drive.google.com/uc?export=view&id=1j_CXRUAmRzj2QtlnBJ0GUO97b-B3Zpv3'),
(18, '2025-09-07 15:04:08', -0.89222100, 119.86660200, 'Jl. H. Hayun', 'https://drive.google.com/uc?export=view&id=1ci4gdLnKXKi9vDArWIlFq_jwUEQsu-AX'),
(19, '2025-09-07 15:06:13', -0.89242100, 119.87011900, 'Jl. Sudirman', 'https://drive.google.com/uc?export=view&id=1ZecPUshbiFaHsukQEP35wgpoKMUroKCF'),
(20, '2025-09-07 15:14:39', -0.88690100, 119.87115800, 'Jl. Samratulangi', 'https://drive.google.com/uc?export=view&id=1M31D4BI1F7JF8IogJZQsVas9BhOa3FJ-'),
(21, '2025-09-07 15:20:35', -0.87494600, 119.87418400, 'Jl. Rusa', 'https://drive.google.com/uc?export=view&id=1YDixEpncmBIgkaIrh8HI57RKNMloaZu1'),
(22, '2025-09-07 15:23:05', -0.87829700, 119.87321300, 'Jl. Domba', 'https://drive.google.com/uc?export=view&id=1DJD_11glnGGKubFKK6U0k9fFlza6GLcd'),
(23, '2025-09-07 15:24:46', -0.88036100, 119.87269900, 'Jl. Tombolotutu', 'https://drive.google.com/uc?export=view&id=1NSRIvGWDZpSCgqnl6-wq6mGalzAlIz1Q'),
(24, '2025-09-07 15:31:56', -0.88036100, 119.87269900, 'Jl. Kaombona', 'https://drive.google.com/uc?export=view&id=1vQuuemhclh1od_TBOD5GjLKuSsOT5dqp'),
(25, '2025-09-14 16:27:26', -0.86119170, 119.87927500, 'Jl. Kampung Nelayan', 'https://drive.google.com/uc?export=view&id=11vRUj56i8v3SRJrf49MztcJMhVXT7Y-V'),
(26, '2025-09-14 16:28:25', -0.92114490, 119.83889430, 'Jl. Padanjakaya - gunung gawalise', 'https://drive.google.com/uc?export=view&id=1zv49WaeGehJE1SXCU8ABqnMQWKXZBO6i'),
(27, '2025-09-14 16:28:50', -0.94018670, 119.90137910, 'Jl. Dewi Sartika', 'https://drive.google.com/uc?export=view&id=1PoFenACXBoq1tYYJV_TcCHDEEWpOabt9'),
(28, '2025-09-21 17:42:17', -0.88315300, 119.87192600, 'Jl. Samratulangi', 'https://drive.google.com/uc?export=view&id=1EgmyuprP-OBVm17D6U1rPOtRw7wJqbGo'),
(29, '2025-09-21 17:45:15', -0.88085400, 119.87251800, 'Jl. Yos Sudarso Gg. 1', 'https://drive.google.com/uc?export=view&id=1KUiPfCLIb1dkFC7ooGGQ5wGwtV_7QHWw'),
(30, '2025-09-21 17:46:38', -0.87936600, 119.87288300, 'Jl. Abadi', 'https://drive.google.com/uc?export=view&id=1nL-P0YoAsxP1M6uGxX5W2uztY_DSQ4fC'),
(31, '2025-09-21 17:50:42', -0.89019500, 119.86842100, 'Jl. A.R. Hakim', 'https://drive.google.com/uc?export=view&id=1W9aAcIV-dY-DxtUXjVfwMgc8jW6NF0ul');

-- --------------------------------------------------------

--
-- Table structure for table `zona_bencana`
--

CREATE TABLE `zona_bencana` (
  `bencana_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `jenis_bencana` enum('tsunami','banjir','gempa') DEFAULT NULL,
  `geometry` geometry NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `adminlog`
--
ALTER TABLE `adminlog`
  ADD PRIMARY KEY (`log_id`),
  ADD KEY `admin_id` (`admin_id`);

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`admin_id`),
  ADD UNIQUE KEY `username` (`username`);

--
-- Indexes for table `evakuasi`
--
ALTER TABLE `evakuasi`
  ADD PRIMARY KEY (`rute_id`),
  ADD KEY `shelter_id` (`shelter_id`);

--
-- Indexes for table `jalan`
--
ALTER TABLE `jalan`
  ADD PRIMARY KEY (`jalan_id`);

--
-- Indexes for table `saved_points`
--
ALTER TABLE `saved_points`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `shelters`
--
ALTER TABLE `shelters`
  ADD PRIMARY KEY (`shelter_id`);

--
-- Indexes for table `titik_survei`
--
ALTER TABLE `titik_survei`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `zona_bencana`
--
ALTER TABLE `zona_bencana`
  ADD PRIMARY KEY (`bencana_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `adminlog`
--
ALTER TABLE `adminlog`
  MODIFY `log_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `admin_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `evakuasi`
--
ALTER TABLE `evakuasi`
  MODIFY `rute_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `jalan`
--
ALTER TABLE `jalan`
  MODIFY `jalan_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `saved_points`
--
ALTER TABLE `saved_points`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `shelters`
--
ALTER TABLE `shelters`
  MODIFY `shelter_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `titik_survei`
--
ALTER TABLE `titik_survei`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=32;

--
-- AUTO_INCREMENT for table `zona_bencana`
--
ALTER TABLE `zona_bencana`
  MODIFY `bencana_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `adminlog`
--
ALTER TABLE `adminlog`
  ADD CONSTRAINT `adminlog_ibfk_1` FOREIGN KEY (`admin_id`) REFERENCES `admins` (`admin_id`) ON DELETE CASCADE;

--
-- Constraints for table `evakuasi`
--
ALTER TABLE `evakuasi`
  ADD CONSTRAINT `evakuasi_ibfk_1` FOREIGN KEY (`shelter_id`) REFERENCES `shelters` (`shelter_id`) ON DELETE SET NULL;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
