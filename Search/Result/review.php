<?php

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $professors = $_POST['professors'] ?? '';
    $review = $_POST['review'] ?? '';
    $comment = $_POST['commentBox'] ?? '';
    $extraData = $_POST['extraData'] ?? '';

    $databaseName = substr($extraData, 0, 4);
    
    $GLOBALS['user'] = 'root';     
    $GLOBALS['password'] = 'PASSWORD'; 
    $GLOBALS['database'] = $databaseName; 
    $GLOBALS['server'] = 'localhost';

    $connection = new mysqli($GLOBALS['server'], $GLOBALS['user'], $GLOBALS['password'], $GLOBALS['database']);
    $conOk=false;
    if ($connection->connect_error) {
        echo 'Could not connect to the database. Error: ';
        echo $connection->connect_errno . ' - ' . $connection->connect_error;

    }
    else{
        $conOk=true;
    }

    $GLOBALS['connection'] = $connection;

    if (empty($professors) || empty($review) || empty($comment)) {
        die("All fields are required!");
    }
    $sql="";
    $table="";
    if (strlen($extraData) >= 6) {
        if (isset($extraData) && substr($extraData, 5, 1) === '1') {
            $table = '`1000`';
        } else if (isset($extraData) && substr($extraData, 5, 1) === '2'){
            $table = '`2000`';
        } else if(isset($extraData) && substr($extraData, 5, 1) === '3'){
            $table = '`3000`';
        } else if(isset($extraData) && substr($extraData, 5, 1) === '4'){
            $table = '`4000`';
        }
    }
    $sql = "INSERT INTO $table (courseCode, professorName, review, comment) VALUES (?, ?, ?, ?)";
    $stmt = $connection->prepare($sql);
    $stmt->bind_param("ssis", $extraData, $professors, $review, $comment);

    if ($stmt->execute()) {
        echo "Review successfully saved!";
    } else {
        echo "Failed to save the review.";
    }

}

?>