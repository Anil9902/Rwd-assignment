CREATE DATABASE community_db;
USE community_db;
CREATE TABLE issues (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  issue VARCHAR(255),
  location VARCHAR(100)
);