-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 19, 2026 at 08:00 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.0.30

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `shop_invoice_db`
--

-- --------------------------------------------------------

--
-- Table structure for table `invoice_detail`
--

CREATE TABLE `invoice_detail` (
  `InvoiceDetail_Id` int(11) NOT NULL,
  `Invoice_Id` int(11) NOT NULL,
  `Product_Id` int(11) NOT NULL,
  `Rate` decimal(12,2) NOT NULL,
  `Unit` varchar(40) NOT NULL,
  `Qty` decimal(12,2) NOT NULL,
  `Disc_Percentage` decimal(5,2) NOT NULL DEFAULT 0.00,
  `NetAmount` decimal(12,2) NOT NULL,
  `TotalAmount` decimal(14,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `invoice_detail`
--

INSERT INTO `invoice_detail` (`InvoiceDetail_Id`, `Invoice_Id`, `Product_Id`, `Rate`, `Unit`, `Qty`, `Disc_Percentage`, `NetAmount`, `TotalAmount`) VALUES
(1, 1, 3, 800.00, 'Piece', 10.00, 10.00, 720.00, 7200.00),
(2, 1, 7, 1800.00, 'Pair', 2.00, 5.00, 1710.00, 3420.00),
(3, 2, 1, 300.00, 'Piece', 100.00, 10.00, 270.00, 27000.00),
(4, 2, 5, 2000.00, 'Piece', 450.00, 90.00, 200.00, 90000.00),
(5, 3, 6, 1200.00, 'Piece', 10.00, 2.00, 1176.00, 11760.00),
(6, 4, 6, 1200.00, 'Piece', 15.00, 10.00, 1080.00, 16200.00),
(7, 4, 7, 1800.00, 'Pair', 5.00, 5.00, 1710.00, 8550.00),
(8, 5, 2, 400.00, 'Piece', 0.90, 0.00, 400.00, 360.00),
(9, 6, 2, 400.00, 'Piece', 15.00, 9.00, 364.00, 5460.00),
(10, 7, 4, 250.00, 'Piece', 10.00, 4.00, 240.00, 2400.00),
(11, 8, 4, 250.00, 'Piece', 76.00, 10.00, 225.00, 17100.00),
(12, 8, 2, 400.00, 'Piece', 15.00, 1.00, 396.00, 5940.00),
(13, 9, 3, 800.00, 'Piece', 2.00, 10.00, 720.00, 1440.00),
(14, 10, 8, 550.00, 'Piece', 5.00, 10.00, 495.00, 2475.00),
(15, 10, 4, 250.00, 'Piece', 5.00, 5.00, 237.50, 1187.50),
(16, 10, 2, 400.00, 'Piece', 200.00, 5.00, 380.00, 76000.00),
(17, 10, 3, 800.00, 'Piece', 3.00, 5.00, 760.00, 2280.00),
(18, 10, 6, 1200.00, 'Piece', 50.00, 3.00, 1164.00, 58200.00),
(19, 10, 7, 1800.00, 'Pair', 1.00, 4.00, 1728.00, 1728.00),
(20, 10, 1, 300.00, 'Piece', 40.00, 2.00, 294.00, 11760.00),
(21, 10, 5, 2000.00, 'Piece', 5.00, 10.00, 1800.00, 9000.00);

-- --------------------------------------------------------

--
-- Table structure for table `invoice_master`
--

CREATE TABLE `invoice_master` (
  `Invoice_Id` int(11) NOT NULL,
  `Invoice_no` int(11) NOT NULL,
  `Invoice_Date` date NOT NULL,
  `CustomerName` varchar(180) NOT NULL,
  `TotalAmount` decimal(14,2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `invoice_master`
--

INSERT INTO `invoice_master` (`Invoice_Id`, `Invoice_no`, `Invoice_Date`, `CustomerName`, `TotalAmount`) VALUES
(1, 1, '2026-11-18', 'Abhishek bhai', 10620.00),
(2, 2, '2026-11-18', 'Jaggubhai', 117000.00),
(3, 3, '2026-11-18', 'Anirudh', 11760.00),
(4, 4, '2026-11-19', 'ALina', 24750.00),
(5, 5, '2026-11-19', 'Anjali ben', 360.00),
(6, 6, '2026-11-19', 'induben', 5460.00),
(7, 7, '2026-11-19', 'rock', 2400.00),
(8, 8, '2026-11-19', 'Adiben', 23040.00),
(9, 9, '2026-11-19', 'Lilaben', 1440.00),
(10, 10, '2026-11-19', 'Akash shah', 162630.50);

-- --------------------------------------------------------

--
-- Table structure for table `product_master`
--

CREATE TABLE `product_master` (
  `Product_ID` int(11) NOT NULL,
  `Product_Name` varchar(150) NOT NULL,
  `Rate` decimal(12,2) NOT NULL DEFAULT 0.00,
  `Unit` varchar(40) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `product_master`
--

INSERT INTO `product_master` (`Product_ID`, `Product_Name`, `Rate`, `Unit`) VALUES
(1, 'T-Shirt', 300.00, 'Piece'),
(2, 'Shirt', 400.00, 'Piece'),
(3, 'Pant', 800.00, 'Piece'),
(4, 'Belt', 250.00, 'Piece'),
(5, 'Watch', 2000.00, 'Piece'),
(6, 'Jeans', 1200.00, 'Piece'),
(7, 'Shoes', 1800.00, 'Pair'),
(8, 'Wallet', 550.00, 'Piece');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `invoice_detail`
--
ALTER TABLE `invoice_detail`
  ADD PRIMARY KEY (`InvoiceDetail_Id`),
  ADD KEY `fk_invoice_detail_master` (`Invoice_Id`),
  ADD KEY `fk_invoice_detail_product` (`Product_Id`);

--
-- Indexes for table `invoice_master`
--
ALTER TABLE `invoice_master`
  ADD PRIMARY KEY (`Invoice_Id`),
  ADD UNIQUE KEY `Invoice_no` (`Invoice_no`);

--
-- Indexes for table `product_master`
--
ALTER TABLE `product_master`
  ADD PRIMARY KEY (`Product_ID`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `invoice_detail`
--
ALTER TABLE `invoice_detail`
  MODIFY `InvoiceDetail_Id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `invoice_master`
--
ALTER TABLE `invoice_master`
  MODIFY `Invoice_Id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=11;

--
-- AUTO_INCREMENT for table `product_master`
--
ALTER TABLE `product_master`
  MODIFY `Product_ID` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `invoice_detail`
--
ALTER TABLE `invoice_detail`
  ADD CONSTRAINT `fk_invoice_detail_master` FOREIGN KEY (`Invoice_Id`) REFERENCES `invoice_master` (`Invoice_Id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_invoice_detail_product` FOREIGN KEY (`Product_Id`) REFERENCES `product_master` (`Product_ID`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
