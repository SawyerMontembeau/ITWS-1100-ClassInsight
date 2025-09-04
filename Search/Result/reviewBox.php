<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    
    $courseId = $_POST['courseid'] ?? '';
    if (empty($courseId)) {
        echo "Error: Course ID not received.";
        exit;
    }
    $databaseName = substr($courseId, 0, 4);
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
    $courseCode=substr($courseId, 5, 4);
    $sql="";
    $table = '';
    if (strlen($courseId) >= 6) {
        if (isset($courseId) && substr($courseId, 5, 1) === '1') {
            $table = '`1000`';
        } else if (isset($courseId) && substr($courseId, 5, 1) === '2'){
            $table = '`2000`';
        } else if(isset($courseId) && substr($courseId, 5, 1) === '3'){
            $table = '`3000`';
        } else if(isset($courseId) && substr($courseId, 5, 1) === '4'){
            $table = '`4000`';
        }
    }
    $sql="SELECT * FROM $table WHERE courseCode='$courseId'";
    $result= $connection->query($sql);
    $numRecords = $result->num_rows;
    $sum=0;
    $count=0;
    
    for($i=0;$i<$numRecords;$i++){
        $row=$result->fetch_assoc();
        $sum+=$row['review'];
        $count++;
    }
    
    if($count != 0){
        $avgScore=$sum/$count;
        $avgScore=round($avgScore,2);
        echo '<div class=classScore>';
        echo 'Class Rating: ';
        echo $avgScore;
        echo '</div>';
    }
    else{
        echo '<div class="commentBox"> No reviews for this class yet.</div>';
    }
    if($numRecords>3){
        $numRecords=3;
    }
    $sql="SELECT * FROM $table WHERE courseCode='$courseId'";
    $result= $connection->query($sql);
    for($i=0;$i<$numRecords;$i++){
        $row=$result->fetch_assoc();
        echo '<div class="commentBox">';
        echo '<div id="profName"> Professor: ';
        echo $row['professorName'];
        echo '</div><div id="reviewScore">';
        echo $row['review'];
        echo ' Star(s)</div><div id="commentDesc">';
        echo $row['comment'];
        echo '</div></div>';
    }
}
?>