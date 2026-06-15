<?php 
header('Content-Type: application/json');

// Enable error logging (remove in production)
error_reporting(E_ALL);
ini_set('display_errors', 0);

require 'db_connect.php';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    //Getting aand saving the form data. And sanitiizing it
    $fname = htmlspecialchars(trim($_POST['fname'] ?? ''));
    $surname = htmlspecialchars(trim($_POST['surname'] ?? ''));
    $company = htmlspecialchars(trim($_POST['company'] ?? ''));
    $email = htmlspecialchars(trim($_POST['email'] ?? ''));
    $phone = htmlspecialchars(trim($_POST['phone'] ?? ''));
    $comments = htmlspecialchars(trim($_POST['comments'] ?? ''));

    //Validating the required fields
    if (empty($fname) || empty($surname) || empty($email)) {
            echo json_encode([
                'success' =>  false,
                'message' => 'Please fill in all required fields.'
            ]);
            exit;
        }

    //Validating email
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        echo json_encode([
                'success' =>  false,
                'message' => 'Please enter a valid email.'
            ]);
            exit;
    }

    // Saving the data in the database and preparing the sql statement to prevent SQL injection
    $sql = "INSERT INTO contacts (fname, surname, company, email, phone, comments) VALUES (?, ?, ?, ?, ?, ?)";
    $statement = $conn->prepare($sql);
    $statement->bind_param("ssssss", $fname, $surname, $company, $email, $phone, $comments);

    if ($statement->execute()) {
        echo json_encode([
                'success' =>  true,
                'message' => 'Thank you! We will be touch soon.'
            ]);
    } else {
        echo json_encode([
                'success' =>  false,
                'message' => 'An error occurred while saving your message. Please try again.'
            ]);
    }
}

$stmt->close();
$conn->close();
?>