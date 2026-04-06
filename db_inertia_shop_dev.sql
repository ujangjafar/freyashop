-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost
-- Generation Time: Apr 22, 2025 at 08:22 AM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_inertia_shop_dev`
--

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `carts`
--

CREATE TABLE `carts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED NOT NULL,
  `quantity` int(10) UNSIGNED NOT NULL DEFAULT 1,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `categories`
--

CREATE TABLE `categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(50) NOT NULL,
  `slug` varchar(50) NOT NULL,
  `media_url` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `categories`
--

INSERT INTO `categories` (`id`, `title`, `slug`, `media_url`, `created_at`, `updated_at`) VALUES
(4, 'New Arrivals', 'new-arrivals', 'http://localhost:8000/storage/uploads/user-1/cat-1-1726889993.png', '2024-09-21 03:40:16', '2024-09-21 03:40:16'),
(5, 'Men', 'men', 'http://localhost:8000/storage/uploads/user-1/cat-2-1726889997.png', '2024-09-21 03:40:25', '2024-09-21 03:40:25'),
(6, 'Women', 'women', 'http://localhost:8000/storage/uploads/user-1/cat-3-1726890001.png', '2024-09-21 03:40:32', '2024-09-21 03:40:32'),
(7, 'Kids', 'kids', 'http://localhost:8000/storage/uploads/user-1/cat-4-1726890006.png', '2024-09-21 03:40:41', '2024-09-21 03:40:41');

-- --------------------------------------------------------

--
-- Table structure for table `cities`
--

CREATE TABLE `cities` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `province_id` bigint(20) UNSIGNED NOT NULL,
  `city_name` varchar(255) NOT NULL,
  `type` varchar(255) NOT NULL,
  `province` varchar(255) NOT NULL,
  `postal_code` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `cities`
--

INSERT INTO `cities` (`id`, `province_id`, `city_name`, `type`, `province`, `postal_code`, `created_at`, `updated_at`) VALUES
(1, 21, 'Aceh Barat', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '23681', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(2, 21, 'Aceh Barat Daya', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '23764', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(3, 21, 'Aceh Besar', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '23951', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(4, 21, 'Aceh Jaya', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '23654', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(5, 21, 'Aceh Selatan', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '23719', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(6, 21, 'Aceh Singkil', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '24785', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(7, 21, 'Aceh Tamiang', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '24476', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(8, 21, 'Aceh Tengah', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '24511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(9, 21, 'Aceh Tenggara', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '24611', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(10, 21, 'Aceh Timur', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '24454', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(11, 21, 'Aceh Utara', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '24382', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(12, 32, 'Agam', 'Kabupaten', 'Sumatera Barat', '26411', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(13, 23, 'Alor', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '85811', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(14, 19, 'Ambon', 'Kota', 'Maluku', '97222', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(15, 34, 'Asahan', 'Kabupaten', 'Sumatera Utara', '21214', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(16, 24, 'Asmat', 'Kabupaten', 'Papua', '99777', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(17, 1, 'Badung', 'Kabupaten', 'Bali', '80351', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(18, 13, 'Balangan', 'Kabupaten', 'Kalimantan Selatan', '71611', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(19, 15, 'Balikpapan', 'Kota', 'Kalimantan Timur', '76111', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(20, 21, 'Banda Aceh', 'Kota', 'Nanggroe Aceh Darussalam (NAD)', '23238', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(21, 18, 'Bandar Lampung', 'Kota', 'Lampung', '35139', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(22, 9, 'Bandung', 'Kabupaten', 'Jawa Barat', '40311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(23, 9, 'Bandung', 'Kota', 'Jawa Barat', '40111', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(24, 9, 'Bandung Barat', 'Kabupaten', 'Jawa Barat', '40721', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(25, 29, 'Banggai', 'Kabupaten', 'Sulawesi Tengah', '94711', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(26, 29, 'Banggai Kepulauan', 'Kabupaten', 'Sulawesi Tengah', '94881', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(27, 2, 'Bangka', 'Kabupaten', 'Bangka Belitung', '33212', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(28, 2, 'Bangka Barat', 'Kabupaten', 'Bangka Belitung', '33315', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(29, 2, 'Bangka Selatan', 'Kabupaten', 'Bangka Belitung', '33719', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(30, 2, 'Bangka Tengah', 'Kabupaten', 'Bangka Belitung', '33613', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(31, 11, 'Bangkalan', 'Kabupaten', 'Jawa Timur', '69118', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(32, 1, 'Bangli', 'Kabupaten', 'Bali', '80619', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(33, 13, 'Banjar', 'Kabupaten', 'Kalimantan Selatan', '70619', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(34, 9, 'Banjar', 'Kota', 'Jawa Barat', '46311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(35, 13, 'Banjarbaru', 'Kota', 'Kalimantan Selatan', '70712', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(36, 13, 'Banjarmasin', 'Kota', 'Kalimantan Selatan', '70117', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(37, 10, 'Banjarnegara', 'Kabupaten', 'Jawa Tengah', '53419', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(38, 28, 'Bantaeng', 'Kabupaten', 'Sulawesi Selatan', '92411', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(39, 5, 'Bantul', 'Kabupaten', 'DI Yogyakarta', '55715', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(40, 33, 'Banyuasin', 'Kabupaten', 'Sumatera Selatan', '30911', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(41, 10, 'Banyumas', 'Kabupaten', 'Jawa Tengah', '53114', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(42, 11, 'Banyuwangi', 'Kabupaten', 'Jawa Timur', '68416', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(43, 13, 'Barito Kuala', 'Kabupaten', 'Kalimantan Selatan', '70511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(44, 14, 'Barito Selatan', 'Kabupaten', 'Kalimantan Tengah', '73711', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(45, 14, 'Barito Timur', 'Kabupaten', 'Kalimantan Tengah', '73671', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(46, 14, 'Barito Utara', 'Kabupaten', 'Kalimantan Tengah', '73881', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(47, 28, 'Barru', 'Kabupaten', 'Sulawesi Selatan', '90719', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(48, 17, 'Batam', 'Kota', 'Kepulauan Riau', '29413', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(49, 10, 'Batang', 'Kabupaten', 'Jawa Tengah', '51211', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(50, 8, 'Batang Hari', 'Kabupaten', 'Jambi', '36613', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(51, 11, 'Batu', 'Kota', 'Jawa Timur', '65311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(52, 34, 'Batu Bara', 'Kabupaten', 'Sumatera Utara', '21655', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(53, 30, 'Bau-Bau', 'Kota', 'Sulawesi Tenggara', '93719', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(54, 9, 'Bekasi', 'Kabupaten', 'Jawa Barat', '17837', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(55, 9, 'Bekasi', 'Kota', 'Jawa Barat', '17121', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(56, 2, 'Belitung', 'Kabupaten', 'Bangka Belitung', '33419', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(57, 2, 'Belitung Timur', 'Kabupaten', 'Bangka Belitung', '33519', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(58, 23, 'Belu', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '85711', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(59, 21, 'Bener Meriah', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '24581', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(60, 26, 'Bengkalis', 'Kabupaten', 'Riau', '28719', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(61, 12, 'Bengkayang', 'Kabupaten', 'Kalimantan Barat', '79213', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(62, 4, 'Bengkulu', 'Kota', 'Bengkulu', '38229', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(63, 4, 'Bengkulu Selatan', 'Kabupaten', 'Bengkulu', '38519', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(64, 4, 'Bengkulu Tengah', 'Kabupaten', 'Bengkulu', '38319', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(65, 4, 'Bengkulu Utara', 'Kabupaten', 'Bengkulu', '38619', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(66, 15, 'Berau', 'Kabupaten', 'Kalimantan Timur', '77311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(67, 24, 'Biak Numfor', 'Kabupaten', 'Papua', '98119', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(68, 22, 'Bima', 'Kabupaten', 'Nusa Tenggara Barat (NTB)', '84171', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(69, 22, 'Bima', 'Kota', 'Nusa Tenggara Barat (NTB)', '84139', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(70, 34, 'Binjai', 'Kota', 'Sumatera Utara', '20712', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(71, 17, 'Bintan', 'Kabupaten', 'Kepulauan Riau', '29135', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(72, 21, 'Bireuen', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '24219', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(73, 31, 'Bitung', 'Kota', 'Sulawesi Utara', '95512', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(74, 11, 'Blitar', 'Kabupaten', 'Jawa Timur', '66171', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(75, 11, 'Blitar', 'Kota', 'Jawa Timur', '66124', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(76, 10, 'Blora', 'Kabupaten', 'Jawa Tengah', '58219', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(77, 7, 'Boalemo', 'Kabupaten', 'Gorontalo', '96319', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(78, 9, 'Bogor', 'Kabupaten', 'Jawa Barat', '16911', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(79, 9, 'Bogor', 'Kota', 'Jawa Barat', '16119', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(80, 11, 'Bojonegoro', 'Kabupaten', 'Jawa Timur', '62119', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(81, 31, 'Bolaang Mongondow (Bolmong)', 'Kabupaten', 'Sulawesi Utara', '95755', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(82, 31, 'Bolaang Mongondow Selatan', 'Kabupaten', 'Sulawesi Utara', '95774', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(83, 31, 'Bolaang Mongondow Timur', 'Kabupaten', 'Sulawesi Utara', '95783', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(84, 31, 'Bolaang Mongondow Utara', 'Kabupaten', 'Sulawesi Utara', '95765', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(85, 30, 'Bombana', 'Kabupaten', 'Sulawesi Tenggara', '93771', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(86, 11, 'Bondowoso', 'Kabupaten', 'Jawa Timur', '68219', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(87, 28, 'Bone', 'Kabupaten', 'Sulawesi Selatan', '92713', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(88, 7, 'Bone Bolango', 'Kabupaten', 'Gorontalo', '96511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(89, 15, 'Bontang', 'Kota', 'Kalimantan Timur', '75313', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(90, 24, 'Boven Digoel', 'Kabupaten', 'Papua', '99662', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(91, 10, 'Boyolali', 'Kabupaten', 'Jawa Tengah', '57312', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(92, 10, 'Brebes', 'Kabupaten', 'Jawa Tengah', '52212', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(93, 32, 'Bukittinggi', 'Kota', 'Sumatera Barat', '26115', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(94, 1, 'Buleleng', 'Kabupaten', 'Bali', '81111', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(95, 28, 'Bulukumba', 'Kabupaten', 'Sulawesi Selatan', '92511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(96, 16, 'Bulungan (Bulongan)', 'Kabupaten', 'Kalimantan Utara', '77211', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(97, 8, 'Bungo', 'Kabupaten', 'Jambi', '37216', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(98, 29, 'Buol', 'Kabupaten', 'Sulawesi Tengah', '94564', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(99, 19, 'Buru', 'Kabupaten', 'Maluku', '97371', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(100, 19, 'Buru Selatan', 'Kabupaten', 'Maluku', '97351', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(101, 30, 'Buton', 'Kabupaten', 'Sulawesi Tenggara', '93754', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(102, 30, 'Buton Utara', 'Kabupaten', 'Sulawesi Tenggara', '93745', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(103, 9, 'Ciamis', 'Kabupaten', 'Jawa Barat', '46211', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(104, 9, 'Cianjur', 'Kabupaten', 'Jawa Barat', '43217', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(105, 10, 'Cilacap', 'Kabupaten', 'Jawa Tengah', '53211', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(106, 3, 'Cilegon', 'Kota', 'Banten', '42417', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(107, 9, 'Cimahi', 'Kota', 'Jawa Barat', '40512', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(108, 9, 'Cirebon', 'Kabupaten', 'Jawa Barat', '45611', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(109, 9, 'Cirebon', 'Kota', 'Jawa Barat', '45116', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(110, 34, 'Dairi', 'Kabupaten', 'Sumatera Utara', '22211', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(111, 24, 'Deiyai (Deliyai)', 'Kabupaten', 'Papua', '98784', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(112, 34, 'Deli Serdang', 'Kabupaten', 'Sumatera Utara', '20511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(113, 10, 'Demak', 'Kabupaten', 'Jawa Tengah', '59519', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(114, 1, 'Denpasar', 'Kota', 'Bali', '80227', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(115, 9, 'Depok', 'Kota', 'Jawa Barat', '16416', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(116, 32, 'Dharmasraya', 'Kabupaten', 'Sumatera Barat', '27612', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(117, 24, 'Dogiyai', 'Kabupaten', 'Papua', '98866', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(118, 22, 'Dompu', 'Kabupaten', 'Nusa Tenggara Barat (NTB)', '84217', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(119, 29, 'Donggala', 'Kabupaten', 'Sulawesi Tengah', '94341', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(120, 26, 'Dumai', 'Kota', 'Riau', '28811', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(121, 33, 'Empat Lawang', 'Kabupaten', 'Sumatera Selatan', '31811', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(122, 23, 'Ende', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '86351', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(123, 28, 'Enrekang', 'Kabupaten', 'Sulawesi Selatan', '91719', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(124, 25, 'Fakfak', 'Kabupaten', 'Papua Barat', '98651', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(125, 23, 'Flores Timur', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '86213', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(126, 9, 'Garut', 'Kabupaten', 'Jawa Barat', '44126', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(127, 21, 'Gayo Lues', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '24653', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(128, 1, 'Gianyar', 'Kabupaten', 'Bali', '80519', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(129, 7, 'Gorontalo', 'Kabupaten', 'Gorontalo', '96218', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(130, 7, 'Gorontalo', 'Kota', 'Gorontalo', '96115', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(131, 7, 'Gorontalo Utara', 'Kabupaten', 'Gorontalo', '96611', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(132, 28, 'Gowa', 'Kabupaten', 'Sulawesi Selatan', '92111', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(133, 11, 'Gresik', 'Kabupaten', 'Jawa Timur', '61115', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(134, 10, 'Grobogan', 'Kabupaten', 'Jawa Tengah', '58111', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(135, 5, 'Gunung Kidul', 'Kabupaten', 'DI Yogyakarta', '55812', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(136, 14, 'Gunung Mas', 'Kabupaten', 'Kalimantan Tengah', '74511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(137, 34, 'Gunungsitoli', 'Kota', 'Sumatera Utara', '22813', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(138, 20, 'Halmahera Barat', 'Kabupaten', 'Maluku Utara', '97757', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(139, 20, 'Halmahera Selatan', 'Kabupaten', 'Maluku Utara', '97911', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(140, 20, 'Halmahera Tengah', 'Kabupaten', 'Maluku Utara', '97853', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(141, 20, 'Halmahera Timur', 'Kabupaten', 'Maluku Utara', '97862', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(142, 20, 'Halmahera Utara', 'Kabupaten', 'Maluku Utara', '97762', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(143, 13, 'Hulu Sungai Selatan', 'Kabupaten', 'Kalimantan Selatan', '71212', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(144, 13, 'Hulu Sungai Tengah', 'Kabupaten', 'Kalimantan Selatan', '71313', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(145, 13, 'Hulu Sungai Utara', 'Kabupaten', 'Kalimantan Selatan', '71419', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(146, 34, 'Humbang Hasundutan', 'Kabupaten', 'Sumatera Utara', '22457', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(147, 26, 'Indragiri Hilir', 'Kabupaten', 'Riau', '29212', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(148, 26, 'Indragiri Hulu', 'Kabupaten', 'Riau', '29319', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(149, 9, 'Indramayu', 'Kabupaten', 'Jawa Barat', '45214', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(150, 24, 'Intan Jaya', 'Kabupaten', 'Papua', '98771', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(151, 6, 'Jakarta Barat', 'Kota', 'DKI Jakarta', '11220', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(152, 6, 'Jakarta Pusat', 'Kota', 'DKI Jakarta', '10540', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(153, 6, 'Jakarta Selatan', 'Kota', 'DKI Jakarta', '12230', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(154, 6, 'Jakarta Timur', 'Kota', 'DKI Jakarta', '13330', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(155, 6, 'Jakarta Utara', 'Kota', 'DKI Jakarta', '14140', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(156, 8, 'Jambi', 'Kota', 'Jambi', '36111', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(157, 24, 'Jayapura', 'Kabupaten', 'Papua', '99352', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(158, 24, 'Jayapura', 'Kota', 'Papua', '99114', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(159, 24, 'Jayawijaya', 'Kabupaten', 'Papua', '99511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(160, 11, 'Jember', 'Kabupaten', 'Jawa Timur', '68113', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(161, 1, 'Jembrana', 'Kabupaten', 'Bali', '82251', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(162, 28, 'Jeneponto', 'Kabupaten', 'Sulawesi Selatan', '92319', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(163, 10, 'Jepara', 'Kabupaten', 'Jawa Tengah', '59419', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(164, 11, 'Jombang', 'Kabupaten', 'Jawa Timur', '61415', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(165, 25, 'Kaimana', 'Kabupaten', 'Papua Barat', '98671', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(166, 26, 'Kampar', 'Kabupaten', 'Riau', '28411', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(167, 14, 'Kapuas', 'Kabupaten', 'Kalimantan Tengah', '73583', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(168, 12, 'Kapuas Hulu', 'Kabupaten', 'Kalimantan Barat', '78719', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(169, 10, 'Karanganyar', 'Kabupaten', 'Jawa Tengah', '57718', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(170, 1, 'Karangasem', 'Kabupaten', 'Bali', '80819', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(171, 9, 'Karawang', 'Kabupaten', 'Jawa Barat', '41311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(172, 17, 'Karimun', 'Kabupaten', 'Kepulauan Riau', '29611', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(173, 34, 'Karo', 'Kabupaten', 'Sumatera Utara', '22119', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(174, 14, 'Katingan', 'Kabupaten', 'Kalimantan Tengah', '74411', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(175, 4, 'Kaur', 'Kabupaten', 'Bengkulu', '38911', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(176, 12, 'Kayong Utara', 'Kabupaten', 'Kalimantan Barat', '78852', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(177, 10, 'Kebumen', 'Kabupaten', 'Jawa Tengah', '54319', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(178, 11, 'Kediri', 'Kabupaten', 'Jawa Timur', '64184', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(179, 11, 'Kediri', 'Kota', 'Jawa Timur', '64125', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(180, 24, 'Keerom', 'Kabupaten', 'Papua', '99461', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(181, 10, 'Kendal', 'Kabupaten', 'Jawa Tengah', '51314', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(182, 30, 'Kendari', 'Kota', 'Sulawesi Tenggara', '93126', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(183, 4, 'Kepahiang', 'Kabupaten', 'Bengkulu', '39319', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(184, 17, 'Kepulauan Anambas', 'Kabupaten', 'Kepulauan Riau', '29991', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(185, 19, 'Kepulauan Aru', 'Kabupaten', 'Maluku', '97681', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(186, 32, 'Kepulauan Mentawai', 'Kabupaten', 'Sumatera Barat', '25771', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(187, 26, 'Kepulauan Meranti', 'Kabupaten', 'Riau', '28791', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(188, 31, 'Kepulauan Sangihe', 'Kabupaten', 'Sulawesi Utara', '95819', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(189, 6, 'Kepulauan Seribu', 'Kabupaten', 'DKI Jakarta', '14550', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(190, 31, 'Kepulauan Siau Tagulandang Biaro (Sitaro)', 'Kabupaten', 'Sulawesi Utara', '95862', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(191, 20, 'Kepulauan Sula', 'Kabupaten', 'Maluku Utara', '97995', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(192, 31, 'Kepulauan Talaud', 'Kabupaten', 'Sulawesi Utara', '95885', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(193, 24, 'Kepulauan Yapen (Yapen Waropen)', 'Kabupaten', 'Papua', '98211', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(194, 8, 'Kerinci', 'Kabupaten', 'Jambi', '37167', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(195, 12, 'Ketapang', 'Kabupaten', 'Kalimantan Barat', '78874', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(196, 10, 'Klaten', 'Kabupaten', 'Jawa Tengah', '57411', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(197, 1, 'Klungkung', 'Kabupaten', 'Bali', '80719', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(198, 30, 'Kolaka', 'Kabupaten', 'Sulawesi Tenggara', '93511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(199, 30, 'Kolaka Utara', 'Kabupaten', 'Sulawesi Tenggara', '93911', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(200, 30, 'Konawe', 'Kabupaten', 'Sulawesi Tenggara', '93411', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(201, 30, 'Konawe Selatan', 'Kabupaten', 'Sulawesi Tenggara', '93811', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(202, 30, 'Konawe Utara', 'Kabupaten', 'Sulawesi Tenggara', '93311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(203, 13, 'Kotabaru', 'Kabupaten', 'Kalimantan Selatan', '72119', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(204, 31, 'Kotamobagu', 'Kota', 'Sulawesi Utara', '95711', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(205, 14, 'Kotawaringin Barat', 'Kabupaten', 'Kalimantan Tengah', '74119', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(206, 14, 'Kotawaringin Timur', 'Kabupaten', 'Kalimantan Tengah', '74364', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(207, 26, 'Kuantan Singingi', 'Kabupaten', 'Riau', '29519', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(208, 12, 'Kubu Raya', 'Kabupaten', 'Kalimantan Barat', '78311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(209, 10, 'Kudus', 'Kabupaten', 'Jawa Tengah', '59311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(210, 5, 'Kulon Progo', 'Kabupaten', 'DI Yogyakarta', '55611', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(211, 9, 'Kuningan', 'Kabupaten', 'Jawa Barat', '45511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(212, 23, 'Kupang', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '85362', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(213, 23, 'Kupang', 'Kota', 'Nusa Tenggara Timur (NTT)', '85119', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(214, 15, 'Kutai Barat', 'Kabupaten', 'Kalimantan Timur', '75711', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(215, 15, 'Kutai Kartanegara', 'Kabupaten', 'Kalimantan Timur', '75511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(216, 15, 'Kutai Timur', 'Kabupaten', 'Kalimantan Timur', '75611', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(217, 34, 'Labuhan Batu', 'Kabupaten', 'Sumatera Utara', '21412', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(218, 34, 'Labuhan Batu Selatan', 'Kabupaten', 'Sumatera Utara', '21511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(219, 34, 'Labuhan Batu Utara', 'Kabupaten', 'Sumatera Utara', '21711', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(220, 33, 'Lahat', 'Kabupaten', 'Sumatera Selatan', '31419', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(221, 14, 'Lamandau', 'Kabupaten', 'Kalimantan Tengah', '74611', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(222, 11, 'Lamongan', 'Kabupaten', 'Jawa Timur', '64125', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(223, 18, 'Lampung Barat', 'Kabupaten', 'Lampung', '34814', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(224, 18, 'Lampung Selatan', 'Kabupaten', 'Lampung', '35511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(225, 18, 'Lampung Tengah', 'Kabupaten', 'Lampung', '34212', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(226, 18, 'Lampung Timur', 'Kabupaten', 'Lampung', '34319', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(227, 18, 'Lampung Utara', 'Kabupaten', 'Lampung', '34516', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(228, 12, 'Landak', 'Kabupaten', 'Kalimantan Barat', '78319', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(229, 34, 'Langkat', 'Kabupaten', 'Sumatera Utara', '20811', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(230, 21, 'Langsa', 'Kota', 'Nanggroe Aceh Darussalam (NAD)', '24412', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(231, 24, 'Lanny Jaya', 'Kabupaten', 'Papua', '99531', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(232, 3, 'Lebak', 'Kabupaten', 'Banten', '42319', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(233, 4, 'Lebong', 'Kabupaten', 'Bengkulu', '39264', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(234, 23, 'Lembata', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '86611', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(235, 21, 'Lhokseumawe', 'Kota', 'Nanggroe Aceh Darussalam (NAD)', '24352', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(236, 32, 'Lima Puluh Koto/Kota', 'Kabupaten', 'Sumatera Barat', '26671', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(237, 17, 'Lingga', 'Kabupaten', 'Kepulauan Riau', '29811', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(238, 22, 'Lombok Barat', 'Kabupaten', 'Nusa Tenggara Barat (NTB)', '83311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(239, 22, 'Lombok Tengah', 'Kabupaten', 'Nusa Tenggara Barat (NTB)', '83511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(240, 22, 'Lombok Timur', 'Kabupaten', 'Nusa Tenggara Barat (NTB)', '83612', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(241, 22, 'Lombok Utara', 'Kabupaten', 'Nusa Tenggara Barat (NTB)', '83711', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(242, 33, 'Lubuk Linggau', 'Kota', 'Sumatera Selatan', '31614', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(243, 11, 'Lumajang', 'Kabupaten', 'Jawa Timur', '67319', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(244, 28, 'Luwu', 'Kabupaten', 'Sulawesi Selatan', '91994', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(245, 28, 'Luwu Timur', 'Kabupaten', 'Sulawesi Selatan', '92981', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(246, 28, 'Luwu Utara', 'Kabupaten', 'Sulawesi Selatan', '92911', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(247, 11, 'Madiun', 'Kabupaten', 'Jawa Timur', '63153', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(248, 11, 'Madiun', 'Kota', 'Jawa Timur', '63122', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(249, 10, 'Magelang', 'Kabupaten', 'Jawa Tengah', '56519', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(250, 10, 'Magelang', 'Kota', 'Jawa Tengah', '56133', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(251, 11, 'Magetan', 'Kabupaten', 'Jawa Timur', '63314', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(252, 9, 'Majalengka', 'Kabupaten', 'Jawa Barat', '45412', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(253, 27, 'Majene', 'Kabupaten', 'Sulawesi Barat', '91411', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(254, 28, 'Makassar', 'Kota', 'Sulawesi Selatan', '90111', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(255, 11, 'Malang', 'Kabupaten', 'Jawa Timur', '65163', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(256, 11, 'Malang', 'Kota', 'Jawa Timur', '65112', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(257, 16, 'Malinau', 'Kabupaten', 'Kalimantan Utara', '77511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(258, 19, 'Maluku Barat Daya', 'Kabupaten', 'Maluku', '97451', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(259, 19, 'Maluku Tengah', 'Kabupaten', 'Maluku', '97513', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(260, 19, 'Maluku Tenggara', 'Kabupaten', 'Maluku', '97651', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(261, 19, 'Maluku Tenggara Barat', 'Kabupaten', 'Maluku', '97465', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(262, 27, 'Mamasa', 'Kabupaten', 'Sulawesi Barat', '91362', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(263, 24, 'Mamberamo Raya', 'Kabupaten', 'Papua', '99381', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(264, 24, 'Mamberamo Tengah', 'Kabupaten', 'Papua', '99553', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(265, 27, 'Mamuju', 'Kabupaten', 'Sulawesi Barat', '91519', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(266, 27, 'Mamuju Utara', 'Kabupaten', 'Sulawesi Barat', '91571', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(267, 31, 'Manado', 'Kota', 'Sulawesi Utara', '95247', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(268, 34, 'Mandailing Natal', 'Kabupaten', 'Sumatera Utara', '22916', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(269, 23, 'Manggarai', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '86551', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(270, 23, 'Manggarai Barat', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '86711', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(271, 23, 'Manggarai Timur', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '86811', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(272, 25, 'Manokwari', 'Kabupaten', 'Papua Barat', '98311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(273, 25, 'Manokwari Selatan', 'Kabupaten', 'Papua Barat', '98355', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(274, 24, 'Mappi', 'Kabupaten', 'Papua', '99853', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(275, 28, 'Maros', 'Kabupaten', 'Sulawesi Selatan', '90511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(276, 22, 'Mataram', 'Kota', 'Nusa Tenggara Barat (NTB)', '83131', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(277, 25, 'Maybrat', 'Kabupaten', 'Papua Barat', '98051', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(278, 34, 'Medan', 'Kota', 'Sumatera Utara', '20228', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(279, 12, 'Melawi', 'Kabupaten', 'Kalimantan Barat', '78619', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(280, 8, 'Merangin', 'Kabupaten', 'Jambi', '37319', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(281, 24, 'Merauke', 'Kabupaten', 'Papua', '99613', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(282, 18, 'Mesuji', 'Kabupaten', 'Lampung', '34911', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(283, 18, 'Metro', 'Kota', 'Lampung', '34111', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(284, 24, 'Mimika', 'Kabupaten', 'Papua', '99962', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(285, 31, 'Minahasa', 'Kabupaten', 'Sulawesi Utara', '95614', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(286, 31, 'Minahasa Selatan', 'Kabupaten', 'Sulawesi Utara', '95914', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(287, 31, 'Minahasa Tenggara', 'Kabupaten', 'Sulawesi Utara', '95995', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(288, 31, 'Minahasa Utara', 'Kabupaten', 'Sulawesi Utara', '95316', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(289, 11, 'Mojokerto', 'Kabupaten', 'Jawa Timur', '61382', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(290, 11, 'Mojokerto', 'Kota', 'Jawa Timur', '61316', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(291, 29, 'Morowali', 'Kabupaten', 'Sulawesi Tengah', '94911', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(292, 33, 'Muara Enim', 'Kabupaten', 'Sumatera Selatan', '31315', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(293, 8, 'Muaro Jambi', 'Kabupaten', 'Jambi', '36311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(294, 4, 'Muko Muko', 'Kabupaten', 'Bengkulu', '38715', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(295, 30, 'Muna', 'Kabupaten', 'Sulawesi Tenggara', '93611', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(296, 14, 'Murung Raya', 'Kabupaten', 'Kalimantan Tengah', '73911', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(297, 33, 'Musi Banyuasin', 'Kabupaten', 'Sumatera Selatan', '30719', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(298, 33, 'Musi Rawas', 'Kabupaten', 'Sumatera Selatan', '31661', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(299, 24, 'Nabire', 'Kabupaten', 'Papua', '98816', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(300, 21, 'Nagan Raya', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '23674', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(301, 23, 'Nagekeo', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '86911', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(302, 17, 'Natuna', 'Kabupaten', 'Kepulauan Riau', '29711', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(303, 24, 'Nduga', 'Kabupaten', 'Papua', '99541', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(304, 23, 'Ngada', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '86413', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(305, 11, 'Nganjuk', 'Kabupaten', 'Jawa Timur', '64414', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(306, 11, 'Ngawi', 'Kabupaten', 'Jawa Timur', '63219', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(307, 34, 'Nias', 'Kabupaten', 'Sumatera Utara', '22876', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(308, 34, 'Nias Barat', 'Kabupaten', 'Sumatera Utara', '22895', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(309, 34, 'Nias Selatan', 'Kabupaten', 'Sumatera Utara', '22865', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(310, 34, 'Nias Utara', 'Kabupaten', 'Sumatera Utara', '22856', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(311, 16, 'Nunukan', 'Kabupaten', 'Kalimantan Utara', '77421', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(312, 33, 'Ogan Ilir', 'Kabupaten', 'Sumatera Selatan', '30811', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(313, 33, 'Ogan Komering Ilir', 'Kabupaten', 'Sumatera Selatan', '30618', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(314, 33, 'Ogan Komering Ulu', 'Kabupaten', 'Sumatera Selatan', '32112', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(315, 33, 'Ogan Komering Ulu Selatan', 'Kabupaten', 'Sumatera Selatan', '32211', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(316, 33, 'Ogan Komering Ulu Timur', 'Kabupaten', 'Sumatera Selatan', '32312', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(317, 11, 'Pacitan', 'Kabupaten', 'Jawa Timur', '63512', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(318, 32, 'Padang', 'Kota', 'Sumatera Barat', '25112', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(319, 34, 'Padang Lawas', 'Kabupaten', 'Sumatera Utara', '22763', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(320, 34, 'Padang Lawas Utara', 'Kabupaten', 'Sumatera Utara', '22753', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(321, 32, 'Padang Panjang', 'Kota', 'Sumatera Barat', '27122', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(322, 32, 'Padang Pariaman', 'Kabupaten', 'Sumatera Barat', '25583', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(323, 34, 'Padang Sidempuan', 'Kota', 'Sumatera Utara', '22727', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(324, 33, 'Pagar Alam', 'Kota', 'Sumatera Selatan', '31512', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(325, 34, 'Pakpak Bharat', 'Kabupaten', 'Sumatera Utara', '22272', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(326, 14, 'Palangka Raya', 'Kota', 'Kalimantan Tengah', '73112', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(327, 33, 'Palembang', 'Kota', 'Sumatera Selatan', '30111', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(328, 28, 'Palopo', 'Kota', 'Sulawesi Selatan', '91911', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(329, 29, 'Palu', 'Kota', 'Sulawesi Tengah', '94111', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(330, 11, 'Pamekasan', 'Kabupaten', 'Jawa Timur', '69319', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(331, 3, 'Pandeglang', 'Kabupaten', 'Banten', '42212', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(332, 9, 'Pangandaran', 'Kabupaten', 'Jawa Barat', '46511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(333, 28, 'Pangkajene Kepulauan', 'Kabupaten', 'Sulawesi Selatan', '90611', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(334, 2, 'Pangkal Pinang', 'Kota', 'Bangka Belitung', '33115', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(335, 24, 'Paniai', 'Kabupaten', 'Papua', '98765', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(336, 28, 'Parepare', 'Kota', 'Sulawesi Selatan', '91123', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(337, 32, 'Pariaman', 'Kota', 'Sumatera Barat', '25511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(338, 29, 'Parigi Moutong', 'Kabupaten', 'Sulawesi Tengah', '94411', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(339, 32, 'Pasaman', 'Kabupaten', 'Sumatera Barat', '26318', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(340, 32, 'Pasaman Barat', 'Kabupaten', 'Sumatera Barat', '26511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(341, 15, 'Paser', 'Kabupaten', 'Kalimantan Timur', '76211', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(342, 11, 'Pasuruan', 'Kabupaten', 'Jawa Timur', '67153', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(343, 11, 'Pasuruan', 'Kota', 'Jawa Timur', '67118', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(344, 10, 'Pati', 'Kabupaten', 'Jawa Tengah', '59114', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(345, 32, 'Payakumbuh', 'Kota', 'Sumatera Barat', '26213', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(346, 25, 'Pegunungan Arfak', 'Kabupaten', 'Papua Barat', '98354', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(347, 24, 'Pegunungan Bintang', 'Kabupaten', 'Papua', '99573', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(348, 10, 'Pekalongan', 'Kabupaten', 'Jawa Tengah', '51161', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(349, 10, 'Pekalongan', 'Kota', 'Jawa Tengah', '51122', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(350, 26, 'Pekanbaru', 'Kota', 'Riau', '28112', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(351, 26, 'Pelalawan', 'Kabupaten', 'Riau', '28311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(352, 10, 'Pemalang', 'Kabupaten', 'Jawa Tengah', '52319', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(353, 34, 'Pematang Siantar', 'Kota', 'Sumatera Utara', '21126', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(354, 15, 'Penajam Paser Utara', 'Kabupaten', 'Kalimantan Timur', '76311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(355, 18, 'Pesawaran', 'Kabupaten', 'Lampung', '35312', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(356, 18, 'Pesisir Barat', 'Kabupaten', 'Lampung', '35974', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(357, 32, 'Pesisir Selatan', 'Kabupaten', 'Sumatera Barat', '25611', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(358, 21, 'Pidie', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '24116', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(359, 21, 'Pidie Jaya', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '24186', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(360, 28, 'Pinrang', 'Kabupaten', 'Sulawesi Selatan', '91251', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(361, 7, 'Pohuwato', 'Kabupaten', 'Gorontalo', '96419', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(362, 27, 'Polewali Mandar', 'Kabupaten', 'Sulawesi Barat', '91311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(363, 11, 'Ponorogo', 'Kabupaten', 'Jawa Timur', '63411', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(364, 12, 'Pontianak', 'Kabupaten', 'Kalimantan Barat', '78971', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(365, 12, 'Pontianak', 'Kota', 'Kalimantan Barat', '78112', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(366, 29, 'Poso', 'Kabupaten', 'Sulawesi Tengah', '94615', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(367, 33, 'Prabumulih', 'Kota', 'Sumatera Selatan', '31121', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(368, 18, 'Pringsewu', 'Kabupaten', 'Lampung', '35719', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(369, 11, 'Probolinggo', 'Kabupaten', 'Jawa Timur', '67282', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(370, 11, 'Probolinggo', 'Kota', 'Jawa Timur', '67215', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(371, 14, 'Pulang Pisau', 'Kabupaten', 'Kalimantan Tengah', '74811', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(372, 20, 'Pulau Morotai', 'Kabupaten', 'Maluku Utara', '97771', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(373, 24, 'Puncak', 'Kabupaten', 'Papua', '98981', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(374, 24, 'Puncak Jaya', 'Kabupaten', 'Papua', '98979', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(375, 10, 'Purbalingga', 'Kabupaten', 'Jawa Tengah', '53312', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(376, 9, 'Purwakarta', 'Kabupaten', 'Jawa Barat', '41119', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(377, 10, 'Purworejo', 'Kabupaten', 'Jawa Tengah', '54111', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(378, 25, 'Raja Ampat', 'Kabupaten', 'Papua Barat', '98489', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(379, 4, 'Rejang Lebong', 'Kabupaten', 'Bengkulu', '39112', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(380, 10, 'Rembang', 'Kabupaten', 'Jawa Tengah', '59219', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(381, 26, 'Rokan Hilir', 'Kabupaten', 'Riau', '28992', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(382, 26, 'Rokan Hulu', 'Kabupaten', 'Riau', '28511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(383, 23, 'Rote Ndao', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '85982', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(384, 21, 'Sabang', 'Kota', 'Nanggroe Aceh Darussalam (NAD)', '23512', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(385, 23, 'Sabu Raijua', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '85391', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(386, 10, 'Salatiga', 'Kota', 'Jawa Tengah', '50711', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(387, 15, 'Samarinda', 'Kota', 'Kalimantan Timur', '75133', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(388, 12, 'Sambas', 'Kabupaten', 'Kalimantan Barat', '79453', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(389, 34, 'Samosir', 'Kabupaten', 'Sumatera Utara', '22392', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(390, 11, 'Sampang', 'Kabupaten', 'Jawa Timur', '69219', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(391, 12, 'Sanggau', 'Kabupaten', 'Kalimantan Barat', '78557', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(392, 24, 'Sarmi', 'Kabupaten', 'Papua', '99373', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(393, 8, 'Sarolangun', 'Kabupaten', 'Jambi', '37419', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(394, 32, 'Sawah Lunto', 'Kota', 'Sumatera Barat', '27416', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(395, 12, 'Sekadau', 'Kabupaten', 'Kalimantan Barat', '79583', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(396, 28, 'Selayar (Kepulauan Selayar)', 'Kabupaten', 'Sulawesi Selatan', '92812', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(397, 4, 'Seluma', 'Kabupaten', 'Bengkulu', '38811', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(398, 10, 'Semarang', 'Kabupaten', 'Jawa Tengah', '50511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(399, 10, 'Semarang', 'Kota', 'Jawa Tengah', '50135', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(400, 19, 'Seram Bagian Barat', 'Kabupaten', 'Maluku', '97561', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(401, 19, 'Seram Bagian Timur', 'Kabupaten', 'Maluku', '97581', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(402, 3, 'Serang', 'Kabupaten', 'Banten', '42182', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(403, 3, 'Serang', 'Kota', 'Banten', '42111', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(404, 34, 'Serdang Bedagai', 'Kabupaten', 'Sumatera Utara', '20915', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(405, 14, 'Seruyan', 'Kabupaten', 'Kalimantan Tengah', '74211', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(406, 26, 'Siak', 'Kabupaten', 'Riau', '28623', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(407, 34, 'Sibolga', 'Kota', 'Sumatera Utara', '22522', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(408, 28, 'Sidenreng Rappang/Rapang', 'Kabupaten', 'Sulawesi Selatan', '91613', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(409, 11, 'Sidoarjo', 'Kabupaten', 'Jawa Timur', '61219', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(410, 29, 'Sigi', 'Kabupaten', 'Sulawesi Tengah', '94364', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(411, 32, 'Sijunjung (Sawah Lunto Sijunjung)', 'Kabupaten', 'Sumatera Barat', '27511', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(412, 23, 'Sikka', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '86121', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(413, 34, 'Simalungun', 'Kabupaten', 'Sumatera Utara', '21162', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(414, 21, 'Simeulue', 'Kabupaten', 'Nanggroe Aceh Darussalam (NAD)', '23891', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(415, 12, 'Singkawang', 'Kota', 'Kalimantan Barat', '79117', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(416, 28, 'Sinjai', 'Kabupaten', 'Sulawesi Selatan', '92615', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(417, 12, 'Sintang', 'Kabupaten', 'Kalimantan Barat', '78619', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(418, 11, 'Situbondo', 'Kabupaten', 'Jawa Timur', '68316', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(419, 5, 'Sleman', 'Kabupaten', 'DI Yogyakarta', '55513', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(420, 32, 'Solok', 'Kabupaten', 'Sumatera Barat', '27365', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(421, 32, 'Solok', 'Kota', 'Sumatera Barat', '27315', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(422, 32, 'Solok Selatan', 'Kabupaten', 'Sumatera Barat', '27779', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(423, 28, 'Soppeng', 'Kabupaten', 'Sulawesi Selatan', '90812', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(424, 25, 'Sorong', 'Kabupaten', 'Papua Barat', '98431', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(425, 25, 'Sorong', 'Kota', 'Papua Barat', '98411', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(426, 25, 'Sorong Selatan', 'Kabupaten', 'Papua Barat', '98454', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(427, 10, 'Sragen', 'Kabupaten', 'Jawa Tengah', '57211', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(428, 9, 'Subang', 'Kabupaten', 'Jawa Barat', '41215', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(429, 21, 'Subulussalam', 'Kota', 'Nanggroe Aceh Darussalam (NAD)', '24882', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(430, 9, 'Sukabumi', 'Kabupaten', 'Jawa Barat', '43311', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(431, 9, 'Sukabumi', 'Kota', 'Jawa Barat', '43114', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(432, 14, 'Sukamara', 'Kabupaten', 'Kalimantan Tengah', '74712', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(433, 10, 'Sukoharjo', 'Kabupaten', 'Jawa Tengah', '57514', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(434, 23, 'Sumba Barat', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '87219', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(435, 23, 'Sumba Barat Daya', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '87453', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(436, 23, 'Sumba Tengah', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '87358', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(437, 23, 'Sumba Timur', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '87112', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(438, 22, 'Sumbawa', 'Kabupaten', 'Nusa Tenggara Barat (NTB)', '84315', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(439, 22, 'Sumbawa Barat', 'Kabupaten', 'Nusa Tenggara Barat (NTB)', '84419', '2024-09-04 03:30:01', '2024-09-04 03:30:01'),
(440, 9, 'Sumedang', 'Kabupaten', 'Jawa Barat', '45326', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(441, 11, 'Sumenep', 'Kabupaten', 'Jawa Timur', '69413', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(442, 8, 'Sungaipenuh', 'Kota', 'Jambi', '37113', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(443, 24, 'Supiori', 'Kabupaten', 'Papua', '98164', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(444, 11, 'Surabaya', 'Kota', 'Jawa Timur', '60119', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(445, 10, 'Surakarta (Solo)', 'Kota', 'Jawa Tengah', '57113', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(446, 13, 'Tabalong', 'Kabupaten', 'Kalimantan Selatan', '71513', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(447, 1, 'Tabanan', 'Kabupaten', 'Bali', '82119', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(448, 28, 'Takalar', 'Kabupaten', 'Sulawesi Selatan', '92212', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(449, 25, 'Tambrauw', 'Kabupaten', 'Papua Barat', '98475', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(450, 16, 'Tana Tidung', 'Kabupaten', 'Kalimantan Utara', '77611', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(451, 28, 'Tana Toraja', 'Kabupaten', 'Sulawesi Selatan', '91819', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(452, 13, 'Tanah Bumbu', 'Kabupaten', 'Kalimantan Selatan', '72211', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(453, 32, 'Tanah Datar', 'Kabupaten', 'Sumatera Barat', '27211', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(454, 13, 'Tanah Laut', 'Kabupaten', 'Kalimantan Selatan', '70811', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(455, 3, 'Tangerang', 'Kabupaten', 'Banten', '15914', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(456, 3, 'Tangerang', 'Kota', 'Banten', '15111', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(457, 3, 'Tangerang Selatan', 'Kota', 'Banten', '15435', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(458, 18, 'Tanggamus', 'Kabupaten', 'Lampung', '35619', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(459, 34, 'Tanjung Balai', 'Kota', 'Sumatera Utara', '21321', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(460, 8, 'Tanjung Jabung Barat', 'Kabupaten', 'Jambi', '36513', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(461, 8, 'Tanjung Jabung Timur', 'Kabupaten', 'Jambi', '36719', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(462, 17, 'Tanjung Pinang', 'Kota', 'Kepulauan Riau', '29111', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(463, 34, 'Tapanuli Selatan', 'Kabupaten', 'Sumatera Utara', '22742', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(464, 34, 'Tapanuli Tengah', 'Kabupaten', 'Sumatera Utara', '22611', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(465, 34, 'Tapanuli Utara', 'Kabupaten', 'Sumatera Utara', '22414', '2024-09-04 03:30:02', '2024-09-04 03:30:02');
INSERT INTO `cities` (`id`, `province_id`, `city_name`, `type`, `province`, `postal_code`, `created_at`, `updated_at`) VALUES
(466, 13, 'Tapin', 'Kabupaten', 'Kalimantan Selatan', '71119', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(467, 16, 'Tarakan', 'Kota', 'Kalimantan Utara', '77114', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(468, 9, 'Tasikmalaya', 'Kabupaten', 'Jawa Barat', '46411', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(469, 9, 'Tasikmalaya', 'Kota', 'Jawa Barat', '46116', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(470, 34, 'Tebing Tinggi', 'Kota', 'Sumatera Utara', '20632', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(471, 8, 'Tebo', 'Kabupaten', 'Jambi', '37519', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(472, 10, 'Tegal', 'Kabupaten', 'Jawa Tengah', '52419', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(473, 10, 'Tegal', 'Kota', 'Jawa Tengah', '52114', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(474, 25, 'Teluk Bintuni', 'Kabupaten', 'Papua Barat', '98551', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(475, 25, 'Teluk Wondama', 'Kabupaten', 'Papua Barat', '98591', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(476, 10, 'Temanggung', 'Kabupaten', 'Jawa Tengah', '56212', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(477, 20, 'Ternate', 'Kota', 'Maluku Utara', '97714', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(478, 20, 'Tidore Kepulauan', 'Kota', 'Maluku Utara', '97815', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(479, 23, 'Timor Tengah Selatan', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '85562', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(480, 23, 'Timor Tengah Utara', 'Kabupaten', 'Nusa Tenggara Timur (NTT)', '85612', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(481, 34, 'Toba Samosir', 'Kabupaten', 'Sumatera Utara', '22316', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(482, 29, 'Tojo Una-Una', 'Kabupaten', 'Sulawesi Tengah', '94683', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(483, 29, 'Toli-Toli', 'Kabupaten', 'Sulawesi Tengah', '94542', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(484, 24, 'Tolikara', 'Kabupaten', 'Papua', '99411', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(485, 31, 'Tomohon', 'Kota', 'Sulawesi Utara', '95416', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(486, 28, 'Toraja Utara', 'Kabupaten', 'Sulawesi Selatan', '91831', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(487, 11, 'Trenggalek', 'Kabupaten', 'Jawa Timur', '66312', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(488, 19, 'Tual', 'Kota', 'Maluku', '97612', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(489, 11, 'Tuban', 'Kabupaten', 'Jawa Timur', '62319', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(490, 18, 'Tulang Bawang', 'Kabupaten', 'Lampung', '34613', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(491, 18, 'Tulang Bawang Barat', 'Kabupaten', 'Lampung', '34419', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(492, 11, 'Tulungagung', 'Kabupaten', 'Jawa Timur', '66212', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(493, 28, 'Wajo', 'Kabupaten', 'Sulawesi Selatan', '90911', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(494, 30, 'Wakatobi', 'Kabupaten', 'Sulawesi Tenggara', '93791', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(495, 24, 'Waropen', 'Kabupaten', 'Papua', '98269', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(496, 18, 'Way Kanan', 'Kabupaten', 'Lampung', '34711', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(497, 10, 'Wonogiri', 'Kabupaten', 'Jawa Tengah', '57619', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(498, 10, 'Wonosobo', 'Kabupaten', 'Jawa Tengah', '56311', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(499, 24, 'Yahukimo', 'Kabupaten', 'Papua', '99041', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(500, 24, 'Yalimo', 'Kabupaten', 'Papua', '99481', '2024-09-04 03:30:02', '2024-09-04 03:30:02'),
(501, 5, 'Yogyakarta', 'Kota', 'DI Yogyakarta', '55111', '2024-09-04 03:30:02', '2024-09-04 03:30:02');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `invoices`
--

CREATE TABLE `invoices` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `order_id` bigint(20) UNSIGNED NOT NULL,
  `paid_at` int(10) UNSIGNED DEFAULT NULL,
  `expired_at` int(10) UNSIGNED DEFAULT NULL,
  `status` varchar(255) DEFAULT '1',
  `raw_response` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`raw_response`)),
  `payment_url` varchar(255) DEFAULT NULL,
  `amount` double DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `invoices`
--

INSERT INTO `invoices` (`id`, `order_id`, `paid_at`, `expired_at`, `status`, `raw_response`, `payment_url`, `amount`, `created_at`, `updated_at`) VALUES
(7, 15, NULL, 1726627385, '3', NULL, 'https://app.sandbox.midtrans.com/snap/v4/redirection/4b6e9941-6b69-40f9-9996-0fdec0e18c50', 15994, '2024-09-18 01:12:04', '2024-09-18 02:50:48'),
(8, 16, NULL, 1727071948, '1', NULL, 'https://app.sandbox.midtrans.com/snap/v4/redirection/3032721d-ba5d-46b0-b2be-524793cab81b', 3758010, '2024-09-23 03:12:28', '2024-09-23 03:12:28'),
(9, 17, NULL, 1727072028, '1', NULL, 'https://app.sandbox.midtrans.com/snap/v4/redirection/361ac006-ad2b-4a1d-b6f6-924436c79630', 3719010, '2024-09-23 03:13:48', '2024-09-23 03:13:48'),
(10, 18, NULL, 1727072123, '1', NULL, 'https://app.sandbox.midtrans.com/snap/v4/redirection/f27e0267-bead-4324-91f5-87b628edb0df', 3718010, '2024-09-23 03:15:23', '2024-09-23 03:15:23'),
(11, 19, 1727230933, 1727241707, '2', '{\"transaction_type\":\"on-us\",\"transaction_time\":\"2024-09-25 09:21:53\",\"transaction_status\":\"settlement\",\"transaction_id\":\"12209b0a-f91f-4c2c-b1f2-ea321fd5583f\",\"status_message\":\"midtrans payment notification\",\"status_code\":\"200\",\"signature_key\":\"f1da3103cd119508e1bd00d3b2933f079bbc5ab4b62d0dcec0094af9ac49f1e979c9f3ca1da22cde5952354708b80ff3ac5699efe1da041ae1b4abb13f50cd55\",\"settlement_time\":\"2024-09-25 09:22:13\",\"reference_id\":\"f629d263-da47-4046-8243-df884ebc97d6\",\"payment_type\":\"qris\",\"order_id\":\"ORD-20240925-69397\",\"merchant_id\":\"G984475591\",\"issuer\":\"gopay\",\"gross_amount\":\"3719010.00\",\"fraud_status\":\"accept\",\"expiry_time\":\"2024-09-25 09:36:53\",\"currency\":\"IDR\",\"acquirer\":\"gopay\"}', 'https://app.sandbox.midtrans.com/snap/v4/redirection/8923b07f-b5a3-4540-814a-8c6e6d68c8e2', 3719010, '2024-09-25 02:21:47', '2024-09-25 02:22:13');

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `media`
--

CREATE TABLE `media` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `filename` varchar(255) DEFAULT NULL,
  `filepath` varchar(255) DEFAULT NULL,
  `role` varchar(255) DEFAULT 'admin',
  `type` varchar(255) DEFAULT 'image',
  `url` varchar(255) DEFAULT NULL,
  `ext` varchar(10) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `media`
--

INSERT INTO `media` (`id`, `user_id`, `filename`, `filepath`, `role`, `type`, `url`, `ext`, `created_at`, `updated_at`) VALUES
(4, 1, 'rectangle-3-1724216243.png', 'uploads/user-1/rectangle-3-1724216243.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/rectangle-3-1724216243.png', 'png', '2024-08-21 04:57:23', '2024-08-21 04:57:23'),
(5, 1, '1-on-1716260974-1724221778.png', 'uploads/user-1/1-on-1716260974-1724221778.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/1-on-1716260974-1724221778.png', 'png', '2024-08-21 06:29:38', '2024-08-21 06:29:38'),
(6, 1, 'mobile-app-store-badge-1724222296.png', 'uploads/user-1/mobile-app-store-badge-1724222296.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/mobile-app-store-badge-1724222296.png', 'png', '2024-08-21 06:38:16', '2024-08-21 06:38:16'),
(7, 1, 'butterscoth-iced-1724222562.jpg', 'uploads/user-1/butterscoth-iced-1724222562.jpg', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/butterscoth-iced-1724222562.jpg', 'jpg', '2024-08-21 06:42:42', '2024-08-21 06:42:42'),
(8, 1, 'cat-1-1726889993.png', 'uploads/user-1/cat-1-1726889993.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/cat-1-1726889993.png', 'png', '2024-09-21 03:39:53', '2024-09-21 03:39:53'),
(9, 1, 'cat-2-1726889997.png', 'uploads/user-1/cat-2-1726889997.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/cat-2-1726889997.png', 'png', '2024-09-21 03:39:57', '2024-09-21 03:39:57'),
(10, 1, 'cat-3-1726890001.png', 'uploads/user-1/cat-3-1726890001.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/cat-3-1726890001.png', 'png', '2024-09-21 03:40:01', '2024-09-21 03:40:01'),
(11, 1, 'cat-4-1726890006.png', 'uploads/user-1/cat-4-1726890006.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/cat-4-1726890006.png', 'png', '2024-09-21 03:40:06', '2024-09-21 03:40:06'),
(12, 1, 'product-1-1726890285.png', 'uploads/user-1/product-1-1726890285.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/product-1-1726890285.png', 'png', '2024-09-21 03:44:45', '2024-09-21 03:44:45'),
(13, 1, 'product-2-1726890289.png', 'uploads/user-1/product-2-1726890289.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/product-2-1726890289.png', 'png', '2024-09-21 03:44:49', '2024-09-21 03:44:49'),
(14, 1, 'product-3-1726890293.png', 'uploads/user-1/product-3-1726890293.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/product-3-1726890293.png', 'png', '2024-09-21 03:44:53', '2024-09-21 03:44:53'),
(15, 1, 'product-4-1726890299.png', 'uploads/user-1/product-4-1726890299.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/product-4-1726890299.png', 'png', '2024-09-21 03:44:59', '2024-09-21 03:44:59'),
(16, 1, 'product-5-1726890303.png', 'uploads/user-1/product-5-1726890303.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/product-5-1726890303.png', 'png', '2024-09-21 03:45:03', '2024-09-21 03:45:03'),
(17, 1, 'product-6-1726890307.png', 'uploads/user-1/product-6-1726890307.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/product-6-1726890307.png', 'png', '2024-09-21 03:45:07', '2024-09-21 03:45:07'),
(18, 1, 'image1-1726890353.png', 'uploads/user-1/image1-1726890353.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/image1-1726890353.png', 'png', '2024-09-21 03:45:53', '2024-09-21 03:45:53'),
(19, 1, 'image3-1726890356.png', 'uploads/user-1/image3-1726890356.png', 'admin', 'image', 'http://localhost:8000/storage/uploads/user-1/image3-1726890356.png', 'png', '2024-09-21 03:45:56', '2024-09-21 03:45:56');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2024_06_22_112504_create_permission_tables', 1),
(7, '2024_08_21_105927_create_media_table', 2),
(8, '2024_08_21_110405_create_personal_access_tokens_table', 2),
(9, '2024_08_21_153540_create_categories_table', 3),
(10, '2024_09_04_102050_create_provinces_table', 4),
(11, '2024_09_04_102526_create_cities_table', 5),
(12, '2024_09_04_103855_create_user_details_table', 6),
(13, '2024_09_04_114628_create_user_shipping_addresses_table', 7),
(14, '2024_09_07_094003_create_products_table', 8),
(15, '2024_09_07_094345_create_product_has_categories_table', 9),
(16, '2024_09_07_111746_create_orders_table', 10),
(17, '2024_09_07_112149_create_order_items_table', 11),
(18, '2024_09_07_112330_create_invoices_table', 12),
(19, '2024_09_12_102006_create_carts_table', 13),
(20, '2024_09_17_115405_edit_product_thumbnail_in_order_items', 14),
(21, '2024_09_18_074448_add_has_reduced_stock_in_orders', 15),
(22, '2024_09_18_081004_add_product_id_in_order_items', 15);

-- --------------------------------------------------------

--
-- Table structure for table `model_has_permissions`
--

CREATE TABLE `model_has_permissions` (
  `permission_id` bigint(20) UNSIGNED NOT NULL,
  `model_type` varchar(255) NOT NULL,
  `model_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `model_has_roles`
--

CREATE TABLE `model_has_roles` (
  `role_id` bigint(20) UNSIGNED NOT NULL,
  `model_type` varchar(255) NOT NULL,
  `model_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `model_has_roles`
--

INSERT INTO `model_has_roles` (`role_id`, `model_type`, `model_id`) VALUES
(1, 'App\\Models\\User', 1),
(3, 'App\\Models\\User', 12);

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `status` varchar(255) DEFAULT '1',
  `shipping_detail` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`shipping_detail`)),
  `shipping_address_detail` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`shipping_address_detail`)),
  `subtotal` double DEFAULT 0,
  `shipping_cost` double DEFAULT 0,
  `tax` double DEFAULT 0,
  `grand_total` double DEFAULT 0,
  `order_date` date DEFAULT NULL,
  `order_code` varchar(255) DEFAULT NULL,
  `resi_code` varchar(255) DEFAULT NULL,
  `notes` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `has_reduced_stock` tinyint(1) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `user_id`, `status`, `shipping_detail`, `shipping_address_detail`, `subtotal`, `shipping_cost`, `tax`, `grand_total`, `order_date`, `order_code`, `resi_code`, `notes`, `created_at`, `updated_at`, `has_reduced_stock`) VALUES
(15, 1, '6', '{\"name\":\"Jalur Nugraha Ekakurir (JNE)\",\"code\":\"jne\",\"service_name\":\"CTC\",\"cost\":10000,\"etd\":\"1-2\"}', '{\"id\":4,\"user_id\":1,\"title\":\"johns house\",\"shipping_name\":\"john doe\",\"shipping_phone\":\"0823234234\",\"shipping_email\":\"john@email.com\",\"shipping_address\":\"Jl. raya pasar minggu\",\"shipping_province_id\":6,\"shipping_city_id\":153,\"shipping_subdistrict_id\":null,\"shipping_province_name\":\"DKI Jakarta\",\"shipping_city_name\":\"Kota Jakarta Selatan\",\"shipping_subdistrict_name\":\"Kalibata\",\"created_at\":\"2024-09-12T04:28:01.000000Z\",\"updated_at\":\"2024-09-12T04:28:01.000000Z\"}', 5400, 10000, 594, 15994, '2024-09-18', 'ORD-20240918-92792', '123123', NULL, '2024-09-18 01:12:03', '2024-09-18 02:48:33', 1),
(16, 12, '1', '{\"name\":\"Jalur Nugraha Ekakurir (JNE)\",\"code\":\"jne\",\"service_name\":\"REG\",\"cost\":105000,\"etd\":\"3-5\"}', '{\"id\":10,\"user_id\":12,\"title\":\"Central Branding Facilitator\",\"shipping_name\":\"Ayana Hilpert\",\"shipping_phone\":\"0832386172200\",\"shipping_email\":\"your.email+fakedata16506@gmail.com\",\"shipping_address\":\"15193 Anderson Estates\",\"shipping_province_id\":1,\"shipping_city_id\":17,\"shipping_subdistrict_id\":null,\"shipping_province_name\":\"Bali\",\"shipping_city_name\":\"Kabupaten Badung\",\"shipping_subdistrict_name\":\"Sabrina Bergstrom\",\"created_at\":\"2024-09-23T02:30:48.000000Z\",\"updated_at\":\"2024-09-23T02:30:48.000000Z\"}', 3291000, 105000, 362010, 3758010, '2024-09-23', 'ORD-20240923-67687', NULL, NULL, '2024-09-23 03:12:28', '2024-09-23 03:12:28', 0),
(17, 12, '1', '{\"name\":\"Jalur Nugraha Ekakurir (JNE)\",\"code\":\"jne\",\"service_name\":\"REG\",\"cost\":66000,\"etd\":\"2-3\"}', '{\"id\":9,\"user_id\":12,\"title\":\"Asha Ryan\'s Address\",\"shipping_name\":\"Asha Ryan\",\"shipping_phone\":\"088285824979\",\"shipping_email\":\"your.email+fakedata12879@gmail.com\",\"shipping_address\":\"4081 Bartoletti Club\",\"shipping_province_id\":5,\"shipping_city_id\":210,\"shipping_subdistrict_id\":null,\"shipping_province_name\":\"DI Yogyakarta\",\"shipping_city_name\":\"Kabupaten Kulon Progo\",\"shipping_subdistrict_name\":\"Tre Paucek\",\"created_at\":\"2024-09-23T02:18:32.000000Z\",\"updated_at\":\"2024-09-23T02:18:32.000000Z\"}', 3291000, 66000, 362010, 3719010, '2024-09-23', 'ORD-20240923-10199', NULL, NULL, '2024-09-23 03:13:48', '2024-09-23 03:13:48', 0),
(18, 12, '1', '{\"name\":\"Jalur Nugraha Ekakurir (JNE)\",\"code\":\"jne\",\"service_name\":\"JTR\",\"cost\":65000,\"etd\":\"4-5\"}', '{\"id\":9,\"user_id\":12,\"title\":\"Asha Ryan\'s Address\",\"shipping_name\":\"Asha Ryan\",\"shipping_phone\":\"088285824979\",\"shipping_email\":\"your.email+fakedata12879@gmail.com\",\"shipping_address\":\"4081 Bartoletti Club\",\"shipping_province_id\":5,\"shipping_city_id\":210,\"shipping_subdistrict_id\":null,\"shipping_province_name\":\"DI Yogyakarta\",\"shipping_city_name\":\"Kabupaten Kulon Progo\",\"shipping_subdistrict_name\":\"Tre Paucek\",\"created_at\":\"2024-09-23T02:18:32.000000Z\",\"updated_at\":\"2024-09-23T02:18:32.000000Z\"}', 3291000, 65000, 362010, 3718010, '2024-09-23', 'ORD-20240923-63995', NULL, NULL, '2024-09-23 03:15:23', '2024-09-23 03:15:23', 0),
(19, 12, '2', '{\"name\":\"Jalur Nugraha Ekakurir (JNE)\",\"code\":\"jne\",\"service_name\":\"REG\",\"cost\":66000,\"etd\":\"2-3\"}', '{\"id\":9,\"user_id\":12,\"title\":\"Asha Ryan\'s Address\",\"shipping_name\":\"Asha Ryan\",\"shipping_phone\":\"088285824979\",\"shipping_email\":\"your.email+fakedata12879@gmail.com\",\"shipping_address\":\"4081 Bartoletti Club\",\"shipping_province_id\":5,\"shipping_city_id\":210,\"shipping_subdistrict_id\":null,\"shipping_province_name\":\"DI Yogyakarta\",\"shipping_city_name\":\"Kabupaten Kulon Progo\",\"shipping_subdistrict_name\":\"Tre Paucek\",\"created_at\":\"2024-09-23T02:18:32.000000Z\",\"updated_at\":\"2024-09-23T02:18:32.000000Z\"}', 3291000, 66000, 362010, 3719010, '2024-09-25', 'ORD-20240925-69397', NULL, NULL, '2024-09-25 02:21:46', '2024-09-25 02:22:13', 0);

-- --------------------------------------------------------

--
-- Table structure for table `order_items`
--

CREATE TABLE `order_items` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `order_id` bigint(20) UNSIGNED NOT NULL,
  `product_title` varchar(255) DEFAULT NULL,
  `product_price` double DEFAULT NULL,
  `product_thumbnail` varchar(255) DEFAULT NULL,
  `qty` int(10) UNSIGNED DEFAULT 0,
  `subtotal` double DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  `product_id` int(10) UNSIGNED DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `order_items`
--

INSERT INTO `order_items` (`id`, `order_id`, `product_title`, `product_price`, `product_thumbnail`, `qty`, `subtotal`, `created_at`, `updated_at`, `product_id`) VALUES
(10, 15, 'Testing 2', 1800, '', 3, 5400, '2024-09-18 01:12:03', '2024-09-18 01:12:03', 3),
(11, 16, 'Lightweight Bomber Jacket', 399000, 'http://localhost:8000/storage/uploads/user-1/product-6-1726890307.png', 6, 2394000, '2024-09-23 03:12:28', '2024-09-23 03:12:28', 8),
(12, 16, 'Premium Cotton Shirt', 299000, 'http://localhost:8000/storage/uploads/user-1/product-3-1726890293.png', 3, 897000, '2024-09-23 03:12:28', '2024-09-23 03:12:28', 7),
(13, 17, 'Lightweight Bomber Jacket', 399000, 'http://localhost:8000/storage/uploads/user-1/product-6-1726890307.png', 6, 2394000, '2024-09-23 03:13:48', '2024-09-23 03:13:48', 8),
(14, 17, 'Premium Cotton Shirt', 299000, 'http://localhost:8000/storage/uploads/user-1/product-3-1726890293.png', 3, 897000, '2024-09-23 03:13:48', '2024-09-23 03:13:48', 7),
(15, 18, 'Lightweight Bomber Jacket', 399000, 'http://localhost:8000/storage/uploads/user-1/product-6-1726890307.png', 6, 2394000, '2024-09-23 03:15:23', '2024-09-23 03:15:23', 8),
(16, 18, 'Premium Cotton Shirt', 299000, 'http://localhost:8000/storage/uploads/user-1/product-3-1726890293.png', 3, 897000, '2024-09-23 03:15:23', '2024-09-23 03:15:23', 7),
(17, 19, 'Lightweight Bomber Jacket', 399000, 'http://localhost:8000/storage/uploads/user-1/product-6-1726890307.png', 6, 2394000, '2024-09-25 02:21:46', '2024-09-25 02:21:46', 8),
(18, 19, 'Premium Cotton Shirt', 299000, 'http://localhost:8000/storage/uploads/user-1/product-3-1726890293.png', 3, 897000, '2024-09-25 02:21:46', '2024-09-25 02:21:46', 7);

-- --------------------------------------------------------

--
-- Table structure for table `password_reset_tokens`
--

CREATE TABLE `password_reset_tokens` (
  `email` varchar(255) NOT NULL,
  `token` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `permissions`
--

CREATE TABLE `permissions` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `display_name` varchar(255) NOT NULL,
  `group_Name` varchar(255) NOT NULL,
  `guard_name` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `personal_access_tokens`
--

INSERT INTO `personal_access_tokens` (`id`, `tokenable_type`, `tokenable_id`, `name`, `token`, `abilities`, `last_used_at`, `expires_at`, `created_at`, `updated_at`) VALUES
(2, 'App\\Models\\User', 7, 'auth_token', '3fa90c7ba5d1ca40acad0e2e615362332c48258d26450e5e07f4147d8d9936d1', '[\"*\"]', NULL, NULL, '2024-09-08 12:12:26', '2024-09-08 12:12:26'),
(3, 'App\\Models\\User', 8, 'auth_token', '7976f0ee3a6953611e86e71bebe1676037a6359e83949d48fc15414e9f3ff44d', '[\"*\"]', NULL, NULL, '2024-09-08 12:13:36', '2024-09-08 12:13:36'),
(13, 'App\\Models\\User', 9, 'auth_token', '3a4a3f15a860076aa60680cf8a0b786b6b3da8098aaa4771aecf400dbe517c0b', '[\"*\"]', NULL, NULL, '2024-09-21 06:35:12', '2024-09-21 06:35:12'),
(21, 'App\\Models\\User', 12, 'auth_token', 'a2aa3a1b971632d4f222d4f11b97ab5b2420864a3bfae9627ef942e0f1e3b0c3', '[\"*\"]', '2024-09-25 03:28:30', NULL, '2024-09-23 00:43:56', '2024-09-25 03:28:30'),
(22, 'App\\Models\\User', 12, 'auth_token', '22df1bd534c5ea5731105ee194ca517a1bd473f248e00ae176497b6c3321e500', '[\"*\"]', '2024-09-25 02:37:20', NULL, '2024-09-23 02:34:49', '2024-09-25 02:37:20');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(100) DEFAULT 'untitled product',
  `slug` varchar(100) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `excerpt` varchar(50) DEFAULT NULL,
  `product_images` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`product_images`)),
  `weight` int(10) UNSIGNED DEFAULT 0,
  `price` double DEFAULT 0,
  `sale_price` double DEFAULT 0,
  `stock` int(10) UNSIGNED DEFAULT 0,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `title`, `slug`, `description`, `excerpt`, `product_images`, `weight`, `price`, `sale_price`, `stock`, `created_at`, `updated_at`) VALUES
(6, 'Classic Hooded Sweatshirt', 'classic-hooded-sweatshirt', '<p id=\"isPasted\"><span style=\"white-space:pre-wrap;\">The Plain Basic collection is the realization of a dedicated and skilled team of international designers based at our Paris Research and Development Center led by Artistic Director Christophe Lemaire. </span></p><ul><li><span style=\"white-space:pre-wrap;\">Made from thick, cotton slub twill fabric with a distinctive texture for a casual style.</span></li><li><span style=\"white-space:pre-wrap;\">Garment-dyed finish creates a washed-out effect. - A workwear-style blouson with a modern, oversized cut. </span></li><li><span style=\"white-space:pre-wrap;\">Thick fabric creates a flattering silhouette. </span></li><li><span style=\"white-space:pre-wrap;\">Features a front pocket and one interior pocket. </span></li><li><span style=\"white-space:pre-wrap;\">A chinstrap and elastic cuffs help keep cold air out.</span><span style=\"white-space:pre-wrap;\"><br></span></li></ul><p><br></p><p><span style=\"white-space:pre-wrap;\">Function details</span></p><ul><li><span style=\"white-space:pre-wrap;\">Fit: Oversized - Pockets: With Pockets(Inside pocket(s))</span></li><li><span style=\"white-space:pre-wrap;\">The images shown may include colors that are not available.</span></li></ul>', 'Made with recycled materials', '[\"http:\\/\\/localhost:8000\\/storage\\/uploads\\/user-1\\/product-1-1726890285.png\",\"http:\\/\\/localhost:8000\\/storage\\/uploads\\/user-1\\/image1-1726890353.png\",\"http:\\/\\/localhost:8000\\/storage\\/uploads\\/user-1\\/image3-1726890356.png\"]', 300, 200000, 0, 120, '2024-09-21 03:42:37', '2024-09-21 03:49:24'),
(7, 'Premium Cotton Shirt', 'premium-cotton-shirt', '<p>Made from 100% premium cotton, this classic navy shirt offers both comfort and style. Perfect for formal events or casual wear with a touch of elegance</p>', 'Made with recycled materials', '[\"http:\\/\\/localhost:8000\\/storage\\/uploads\\/user-1\\/product-3-1726890293.png\"]', 300, 379000, 299000, 123, '2024-09-21 03:52:04', '2024-09-21 03:53:45'),
(8, 'Lightweight Bomber Jacket', 'lightweight-bomber-jacket', '<p>This lightweight bomber jacket is designed for both comfort and durability. With its stylish olive green color and minimal design, it&#39;s a go-to jacket for everyday use.</p>', 'Made with recycled materials', '[\"http:\\/\\/localhost:8000\\/storage\\/uploads\\/user-1\\/product-6-1726890307.png\"]', 400, 459000, 399000, 120, '2024-09-21 03:54:24', '2024-09-21 03:54:54'),
(9, 'High-Waist Pleated Skirt', 'high-waist-pleated-skirt', '<p>A chic high-waist pleated skirt that adds a touch of elegance to any outfit. Pair with a blouse or casual tee for a versatile look.</p>', 'Made with recycled materials', '[\"http:\\/\\/localhost:8000\\/storage\\/uploads\\/user-1\\/product-5-1726890303.png\"]', 300, 259000, 200000, 120, '2024-09-21 03:55:20', '2024-09-21 03:55:47'),
(10, 'Premium Cotton Shirt - Black', 'premium-cotton-shirt-black', '<p>Made from 100% premium cotton, this classic navy shirt offers both comfort and style. Perfect for formal events or casual wear with a touch of elegance.</p>', 'Made with recycled materials', '[\"http:\\/\\/localhost:8000\\/storage\\/uploads\\/user-1\\/product-4-1726890299.png\"]', 300, 379000, 0, 120, '2024-09-21 03:56:26', '2024-09-21 03:56:48');

-- --------------------------------------------------------

--
-- Table structure for table `product_has_categories`
--

CREATE TABLE `product_has_categories` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `product_id` bigint(20) UNSIGNED NOT NULL,
  `category_id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `product_has_categories`
--

INSERT INTO `product_has_categories` (`id`, `product_id`, `category_id`, `created_at`, `updated_at`) VALUES
(4, 6, 6, NULL, NULL),
(5, 6, 4, NULL, NULL),
(6, 7, 5, NULL, NULL),
(7, 8, 5, NULL, NULL),
(8, 9, 6, NULL, NULL),
(9, 10, 5, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `provinces`
--

CREATE TABLE `provinces` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `province` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `provinces`
--

INSERT INTO `provinces` (`id`, `province`, `created_at`, `updated_at`) VALUES
(1, 'Bali', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(2, 'Bangka Belitung', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(3, 'Banten', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(4, 'Bengkulu', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(5, 'DI Yogyakarta', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(6, 'DKI Jakarta', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(7, 'Gorontalo', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(8, 'Jambi', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(9, 'Jawa Barat', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(10, 'Jawa Tengah', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(11, 'Jawa Timur', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(12, 'Kalimantan Barat', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(13, 'Kalimantan Selatan', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(14, 'Kalimantan Tengah', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(15, 'Kalimantan Timur', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(16, 'Kalimantan Utara', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(17, 'Kepulauan Riau', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(18, 'Lampung', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(19, 'Maluku', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(20, 'Maluku Utara', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(21, 'Nanggroe Aceh Darussalam (NAD)', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(22, 'Nusa Tenggara Barat (NTB)', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(23, 'Nusa Tenggara Timur (NTT)', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(24, 'Papua', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(25, 'Papua Barat', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(26, 'Riau', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(27, 'Sulawesi Barat', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(28, 'Sulawesi Selatan', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(29, 'Sulawesi Tengah', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(30, 'Sulawesi Tenggara', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(31, 'Sulawesi Utara', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(32, 'Sumatera Barat', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(33, 'Sumatera Selatan', '2024-09-04 03:29:06', '2024-09-04 03:29:06'),
(34, 'Sumatera Utara', '2024-09-04 03:29:06', '2024-09-04 03:29:06');

-- --------------------------------------------------------

--
-- Table structure for table `roles`
--

CREATE TABLE `roles` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `display_name` varchar(255) NOT NULL,
  `guard_name` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `roles`
--

INSERT INTO `roles` (`id`, `name`, `display_name`, `guard_name`, `created_at`, `updated_at`) VALUES
(1, 'super_admin', 'Super Admin', 'web', '2024-08-07 05:21:45', '2024-08-07 05:21:45'),
(2, 'admin', 'Admin', 'web', '2024-08-07 07:51:16', '2024-08-07 08:11:02'),
(3, 'customer', 'Customer', 'web', '2024-08-07 07:52:20', '2024-08-07 07:52:20');

-- --------------------------------------------------------

--
-- Table structure for table `role_has_permissions`
--

CREATE TABLE `role_has_permissions` (
  `permission_id` bigint(20) UNSIGNED NOT NULL,
  `role_id` bigint(20) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('1KCcIjEolbhDxr5kfMM4agLkhSngRMor7u1ilD0s', NULL, '127.0.0.1', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoicloyMlY3WTAwTVd1akgxQm9icW9CSTQyUlZweXRVRWE1S0F5REltcSI7czozOiJ1cmwiO2E6MTp7czo4OiJpbnRlbmRlZCI7czozNzoiaHR0cDovL2xvY2FsaG9zdDo4MDAwL2Rhc2hib2FyZC91c2VycyI7fXM6OToiX3ByZXZpb3VzIjthOjE6e3M6MzoidXJsIjtzOjI3OiJodHRwOi8vbG9jYWxob3N0OjgwMDAvbG9naW4iO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19', 1727067479),
('5fgcHSCf4Tsn8wIO20tuYZzzm9ftNv9hkZjRoofx', NULL, '127.0.0.1', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiY1ZWdkc1eGZyWU5FRjFXeWxXS1VhY0d6Uzd6UFh5a0tFUWtXRWJIUyI7czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319czozOiJ1cmwiO2E6MTp7czo4OiJpbnRlbmRlZCI7czozMToiaHR0cDovL2xvY2FsaG9zdDo4MDAwL2Rhc2hib2FyZCI7fX0=', 1726924663),
('aZpounKrukN0qmYNbf5iA4BLYvYEQuECvDjKpPEv', 1, '127.0.0.1', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36', 'YTo1OntzOjY6Il90b2tlbiI7czo0MDoiNUpDbjRSZ0hEZld4ZlRRdjg5U09kbzN2c0dBcDFORE51Y0VZdldabyI7czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319czozOiJ1cmwiO2E6MDp7fXM6NTA6ImxvZ2luX3dlYl81OWJhMzZhZGRjMmIyZjk0MDE1ODBmMDE0YzdmNThlYTRlMzA5ODlkIjtpOjE7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MzE6Imh0dHA6Ly9sb2NhbGhvc3Q6ODAwMC9kYXNoYm9hcmQiO319', 1726937282),
('bjdZcKxaJ8amaasPnN8hSGog0JQJMRfa1XAvzCr2', 1, '127.0.0.1', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36', 'YTo1OntzOjY6Il90b2tlbiI7czo0MDoiaHFKQXJLQWhqdGMzd2dBeXU4ZHY0ZDRGRVhFbUJ1dXdGNFhkR0l0WSI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6NDQ6Imh0dHA6Ly9sb2NhbGhvc3Q6ODAwMC9kYXNoYm9hcmQvdXNlcnM/cGFnZT0yIjt9czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319czozOiJ1cmwiO2E6MDp7fXM6NTA6ImxvZ2luX3dlYl81OWJhMzZhZGRjMmIyZjk0MDE1ODBmMDE0YzdmNThlYTRlMzA5ODlkIjtpOjE7fQ==', 1726902952),
('kRC4YA6KAJV1c89jlazNXtk5TiR5Fex6ILcVXsM8', 1, '127.0.0.1', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoiTHQxUE9kT0ZCdGRJTDNQMnR5ZUdnV1NwSThERFg0TlpOSnVqS1RBMiI7czo1MDoibG9naW5fd2ViXzU5YmEzNmFkZGMyYjJmOTQwMTU4MGYwMTRjN2Y1OGVhNGUzMDk4OWQiO2k6MTtzOjk6Il9wcmV2aW91cyI7YToxOntzOjM6InVybCI7czozMToiaHR0cDovLzEyNy4wLjAuMTo4MDAwL2Rhc2hib2FyZCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1728707763),
('rkHtVPFPwg9ZGGDta4Q8FqJyiv7PqJegohIclVJT', 1, '127.0.0.1', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36', 'YTo1OntzOjY6Il90b2tlbiI7czo0MDoiTFMwQmljdTBaSzBYenRpSHQwZFpjYnFUYW5xV0ltQ0pHU0FyN2xaYSI7czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319czozOiJ1cmwiO2E6MDp7fXM6NTA6ImxvZ2luX3dlYl81OWJhMzZhZGRjMmIyZjk0MDE1ODBmMDE0YzdmNThlYTRlMzA5ODlkIjtpOjE7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mzc6Imh0dHA6Ly9sb2NhbGhvc3Q6ODAwMC9kYXNoYm9hcmQvdXNlcnMiO319', 1727058724),
('vj3mm8PHBhL3DfqZbvMZWp8fQNyVMqN67Z1tQV7Z', NULL, '127.0.0.1', 'PostmanRuntime/7.42.0', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoidTJ5OHJhdHVna1Rub1dyVWZaajZJME1reDRUaExzSFFlWnREaUcyOSI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjc6Imh0dHA6Ly9sb2NhbGhvc3Q6ODAwMC9sb2dpbiI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1726901139),
('wB6P8aP2wKqRin58qKLG1FOh1w9MTfvXEiRe6ZRV', 1, '127.0.0.1', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Safari/537.36', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoid3g4M1dXb3VXbndUQ1BEaHVhdXNwTmNvMEo3VXhVbjZ6SmV1dnVyayI7czo1MDoibG9naW5fd2ViXzU5YmEzNmFkZGMyYjJmOTQwMTU4MGYwMTRjN2Y1OGVhNGUzMDk4OWQiO2k6MTtzOjk6Il9wcmV2aW91cyI7YToxOntzOjM6InVybCI7czozMToiaHR0cDovLzEyNy4wLjAuMTo4MDAwL2Rhc2hib2FyZCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1727012275),
('YtSfmAf8I4HO8nXLiFh3qVV1SjSXtd2gZwCJfYYB', 1, '127.0.0.1', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0.0.0 Safari/537.36', 'YTo1OntzOjY6Il90b2tlbiI7czo0MDoiSDFqMEVCNHQzQUM1UFd0bElEb2dvcmx0YlJ0QjlZUmV5TkVwSnVrciI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mzc6Imh0dHA6Ly9sb2NhbGhvc3Q6ODAwMC9kYXNoYm9hcmQvbWVkaWEiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX1zOjM6InVybCI7YTowOnt9czo1MDoibG9naW5fd2ViXzU5YmEzNmFkZGMyYjJmOTQwMTU4MGYwMTRjN2Y1OGVhNGUzMDk4OWQiO2k6MTt9', 1727234997),
('znp5WwgubIyDxVRazEgXD0IdGUy7XOcQmfvPFLAt', NULL, '127.0.0.1', 'PostmanRuntime/7.42.0', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiSXc1SE9uSHVrSVhwdmVqVW1oa0NyMHRuN2taMGFXYlJZQTh2NkZFQSI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6Mjc6Imh0dHA6Ly9sb2NhbGhvc3Q6ODAwMC9sb2dpbiI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1727058873);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `email_verified_at` timestamp NULL DEFAULT NULL,
  `password` varchar(255) NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `email_verified_at`, `password`, `remember_token`, `created_at`, `updated_at`) VALUES
(1, 'Super Admin', 'super_admin@inertiashop.dev', NULL, '$2y$12$k4gJLANDO5l41Q2nH8MI7..95jf6V/vAe36XfdkKh3ghoARipAuwm', '8EWjcPsV6W5IKuCJFoc3ppOODCaUSjLGEJyr5yDMpPWNIFugsFdXvUIJpO6p', '2024-08-07 05:21:46', '2024-09-21 03:38:32'),
(12, 'Biruni Dev', 'birunidev@gmail.com', NULL, '$2y$12$ICcVu.Iv48dN.TUfN/MpnusOtJ4kZi71gs7we7kJsySc6OAcZZ/PC', NULL, '2024-09-23 00:43:56', '2024-09-23 00:52:18');

-- --------------------------------------------------------

--
-- Table structure for table `user_details`
--

CREATE TABLE `user_details` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `profile_picture` varchar(255) DEFAULT NULL,
  `billing_name` varchar(100) DEFAULT NULL,
  `billing_phone` varchar(15) DEFAULT NULL,
  `billing_email` varchar(100) DEFAULT NULL,
  `billing_address` varchar(255) DEFAULT NULL,
  `billing_province_id` int(10) UNSIGNED DEFAULT NULL,
  `billing_city_id` int(10) UNSIGNED DEFAULT NULL,
  `billing_subdistrict_id` int(10) UNSIGNED DEFAULT NULL,
  `billing_province_name` varchar(255) DEFAULT NULL,
  `billing_city_name` varchar(255) DEFAULT NULL,
  `billing_subdistrict_name` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user_details`
--

INSERT INTO `user_details` (`id`, `user_id`, `profile_picture`, `billing_name`, `billing_phone`, `billing_email`, `billing_address`, `billing_province_id`, `billing_city_id`, `billing_subdistrict_id`, `billing_province_name`, `billing_city_name`, `billing_subdistrict_name`, `created_at`, `updated_at`) VALUES
(2, 1, 'http://localhost:8000/storage/uploads/user-1/butterscoth-iced-1724222562.jpg', 'John Test Update asdasd', '082442331321', 'john@email.dev', 'test', 13, 143, NULL, 'Kalimantan Selatan', 'Kabupaten Hulu Sungai Selatan', 'Test', '2024-09-04 04:19:54', '2024-09-12 04:11:34'),
(4, 12, NULL, 'Testing Editing', '0882312321324', 'testing@inertia.dev', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '2024-09-23 00:43:56', '2024-09-23 02:14:46');

-- --------------------------------------------------------

--
-- Table structure for table `user_shipping_addresses`
--

CREATE TABLE `user_shipping_addresses` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(100) DEFAULT NULL,
  `shipping_name` varchar(100) DEFAULT NULL,
  `shipping_phone` varchar(15) DEFAULT NULL,
  `shipping_email` varchar(100) DEFAULT NULL,
  `shipping_address` varchar(255) DEFAULT NULL,
  `shipping_province_id` int(10) UNSIGNED DEFAULT NULL,
  `shipping_city_id` int(10) UNSIGNED DEFAULT NULL,
  `shipping_subdistrict_id` int(10) UNSIGNED DEFAULT NULL,
  `shipping_province_name` varchar(255) DEFAULT NULL,
  `shipping_city_name` varchar(255) DEFAULT NULL,
  `shipping_subdistrict_name` varchar(255) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `user_shipping_addresses`
--

INSERT INTO `user_shipping_addresses` (`id`, `user_id`, `title`, `shipping_name`, `shipping_phone`, `shipping_email`, `shipping_address`, `shipping_province_id`, `shipping_city_id`, `shipping_subdistrict_id`, `shipping_province_name`, `shipping_city_name`, `shipping_subdistrict_name`, `created_at`, `updated_at`) VALUES
(4, 1, 'johns house', 'john doe', '0823234234', 'john@email.com', 'Jl. raya pasar minggu', 6, 153, NULL, 'DKI Jakarta', 'Kota Jakarta Selatan', 'Kalibata', '2024-09-12 04:28:01', '2024-09-12 04:28:01'),
(9, 12, 'Asha Ryan\'s Address', 'Asha Ryan', '088285824979', 'your.email+fakedata12879@gmail.com', '4081 Bartoletti Club', 5, 210, NULL, 'DI Yogyakarta', 'Kabupaten Kulon Progo', 'Tre Paucek', '2024-09-23 02:18:32', '2024-09-23 02:18:32'),
(10, 12, 'Central Branding Facilitator', 'Ayana Hilpert', '0832386172200', 'your.email+fakedata16506@gmail.com', '15193 Anderson Estates', 1, 17, NULL, 'Bali', 'Kabupaten Badung', 'Sabrina Bergstrom', '2024-09-23 02:30:48', '2024-09-23 02:30:48');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `carts`
--
ALTER TABLE `carts`
  ADD PRIMARY KEY (`id`),
  ADD KEY `carts_user_id_foreign` (`user_id`),
  ADD KEY `carts_product_id_foreign` (`product_id`);

--
-- Indexes for table `categories`
--
ALTER TABLE `categories`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cities`
--
ALTER TABLE `cities`
  ADD PRIMARY KEY (`id`),
  ADD KEY `cities_province_id_foreign` (`province_id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `invoices`
--
ALTER TABLE `invoices`
  ADD PRIMARY KEY (`id`),
  ADD KEY `invoices_order_id_foreign` (`order_id`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `media`
--
ALTER TABLE `media`
  ADD PRIMARY KEY (`id`),
  ADD KEY `media_user_id_foreign` (`user_id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `model_has_permissions`
--
ALTER TABLE `model_has_permissions`
  ADD PRIMARY KEY (`permission_id`,`model_id`,`model_type`),
  ADD KEY `model_has_permissions_model_id_model_type_index` (`model_id`,`model_type`);

--
-- Indexes for table `model_has_roles`
--
ALTER TABLE `model_has_roles`
  ADD PRIMARY KEY (`role_id`,`model_id`,`model_type`),
  ADD KEY `model_has_roles_model_id_model_type_index` (`model_id`,`model_type`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `orders_order_code_unique` (`order_code`),
  ADD KEY `orders_user_id_foreign` (`user_id`);

--
-- Indexes for table `order_items`
--
ALTER TABLE `order_items`
  ADD PRIMARY KEY (`id`),
  ADD KEY `order_items_order_id_foreign` (`order_id`);

--
-- Indexes for table `password_reset_tokens`
--
ALTER TABLE `password_reset_tokens`
  ADD PRIMARY KEY (`email`);

--
-- Indexes for table `permissions`
--
ALTER TABLE `permissions`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `permissions_name_guard_name_unique` (`name`,`guard_name`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `product_has_categories`
--
ALTER TABLE `product_has_categories`
  ADD PRIMARY KEY (`id`),
  ADD KEY `product_has_categories_product_id_foreign` (`product_id`),
  ADD KEY `product_has_categories_category_id_foreign` (`category_id`);

--
-- Indexes for table `provinces`
--
ALTER TABLE `provinces`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `roles`
--
ALTER TABLE `roles`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `roles_name_guard_name_unique` (`name`,`guard_name`);

--
-- Indexes for table `role_has_permissions`
--
ALTER TABLE `role_has_permissions`
  ADD PRIMARY KEY (`permission_id`,`role_id`),
  ADD KEY `role_has_permissions_role_id_foreign` (`role_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- Indexes for table `user_details`
--
ALTER TABLE `user_details`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_details_user_id_foreign` (`user_id`);

--
-- Indexes for table `user_shipping_addresses`
--
ALTER TABLE `user_shipping_addresses`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_shipping_addresses_user_id_foreign` (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `carts`
--
ALTER TABLE `carts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `categories`
--
ALTER TABLE `categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `cities`
--
ALTER TABLE `cities`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=502;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `invoices`
--
ALTER TABLE `invoices`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=12;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `media`
--
ALTER TABLE `media`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=20;

--
-- AUTO_INCREMENT for table `order_items`
--
ALTER TABLE `order_items`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `permissions`
--
ALTER TABLE `permissions`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `product_has_categories`
--
ALTER TABLE `product_has_categories`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=10;

--
-- AUTO_INCREMENT for table `provinces`
--
ALTER TABLE `provinces`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=35;

--
-- AUTO_INCREMENT for table `roles`
--
ALTER TABLE `roles`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- AUTO_INCREMENT for table `user_details`
--
ALTER TABLE `user_details`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `user_shipping_addresses`
--
ALTER TABLE `user_shipping_addresses`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `carts`
--
ALTER TABLE `carts`
  ADD CONSTRAINT `carts_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `carts_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `cities`
--
ALTER TABLE `cities`
  ADD CONSTRAINT `cities_province_id_foreign` FOREIGN KEY (`province_id`) REFERENCES `provinces` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `invoices`
--
ALTER TABLE `invoices`
  ADD CONSTRAINT `invoices_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `media`
--
ALTER TABLE `media`
  ADD CONSTRAINT `media_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `model_has_permissions`
--
ALTER TABLE `model_has_permissions`
  ADD CONSTRAINT `model_has_permissions_permission_id_foreign` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `model_has_roles`
--
ALTER TABLE `model_has_roles`
  ADD CONSTRAINT `model_has_roles_role_id_foreign` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `orders`
--
ALTER TABLE `orders`
  ADD CONSTRAINT `orders_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `order_items`
--
ALTER TABLE `order_items`
  ADD CONSTRAINT `order_items_order_id_foreign` FOREIGN KEY (`order_id`) REFERENCES `orders` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `product_has_categories`
--
ALTER TABLE `product_has_categories`
  ADD CONSTRAINT `product_has_categories_category_id_foreign` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `product_has_categories_product_id_foreign` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `role_has_permissions`
--
ALTER TABLE `role_has_permissions`
  ADD CONSTRAINT `role_has_permissions_permission_id_foreign` FOREIGN KEY (`permission_id`) REFERENCES `permissions` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `role_has_permissions_role_id_foreign` FOREIGN KEY (`role_id`) REFERENCES `roles` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `user_details`
--
ALTER TABLE `user_details`
  ADD CONSTRAINT `user_details_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `user_shipping_addresses`
--
ALTER TABLE `user_shipping_addresses`
  ADD CONSTRAINT `user_shipping_addresses_user_id_foreign` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
