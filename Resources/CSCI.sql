-- phpMyAdmin SQL Dump
-- version 5.2.1deb3
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Dec 09, 2024 at 05:13 PM
-- Server version: 10.11.8-MariaDB-0ubuntu0.24.04.1
-- PHP Version: 8.3.6

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `CSCI`
--

-- --------------------------------------------------------

--
-- Table structure for table `1000`
--

CREATE TABLE `1000` (
  `reviewId` int(3) NOT NULL,
  `courseCode` varchar(10) NOT NULL,
  `professorName` varchar(100) NOT NULL,
  `review` int(1) NOT NULL,
  `comment` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `1000`
--

INSERT INTO `1000` (`reviewId`, `courseCode`, `professorName`, `review`, `comment`) VALUES
(1, 'CSCI-1200', 'Jidong Xiao, Meredith Elizabeth Widman', 4, 'Great class, very kind professor'),
(2, 'CSCI-1200', 'Jidong Xiao, Meredith Elizabeth Widman', 3, 'tests are way too hard'),
(3, 'CSCI-1200', 'Jidong Xiao, Meredith Elizabeth Widman', 5, '5 out of 5'),
(4, 'CSCI-1200', 'Jidong Xiao, Meredith Elizabeth Widman', 5, '5/5'),
(5, 'CSCI-1100', 'Neha Keshan, Mark Richard Gilder, Shianne M. Hulbert', 1, 'this is a review');

-- --------------------------------------------------------

--
-- Table structure for table `2000`
--

CREATE TABLE `2000` (
  `reviewId` int(3) NOT NULL,
  `courseCode` varchar(10) NOT NULL,
  `professorName` varchar(100) NOT NULL,
  `review` int(1) NOT NULL,
  `comment` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `3000`
--

CREATE TABLE `3000` (
  `reviewId` int(3) NOT NULL,
  `courseCode` varchar(10) NOT NULL,
  `professorName` varchar(100) NOT NULL,
  `review` int(1) NOT NULL,
  `comment` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Table structure for table `4000`
--

CREATE TABLE `4000` (
  `reviewId` int(3) NOT NULL,
  `courseCode` varchar(10) NOT NULL,
  `professorName` varchar(100) NOT NULL,
  `review` int(1) NOT NULL,
  `comment` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `1000`
--
ALTER TABLE `1000`
  ADD PRIMARY KEY (`reviewId`);

--
-- Indexes for table `2000`
--
ALTER TABLE `2000`
  ADD PRIMARY KEY (`reviewId`);

--
-- Indexes for table `3000`
--
ALTER TABLE `3000`
  ADD PRIMARY KEY (`reviewId`);

--
-- Indexes for table `4000`
--
ALTER TABLE `4000`
  ADD PRIMARY KEY (`reviewId`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `1000`
--
ALTER TABLE `1000`
  MODIFY `reviewId` int(3) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `2000`
--
ALTER TABLE `2000`
  MODIFY `reviewId` int(3) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `3000`
--
ALTER TABLE `3000`
  MODIFY `reviewId` int(3) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `4000`
--
ALTER TABLE `4000`
  MODIFY `reviewId` int(3) NOT NULL AUTO_INCREMENT;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
