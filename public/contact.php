<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

// Handle preflight OPTIONS request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    if ($data) {
        $name = strip_tags($data['name'] ?? 'Not provided');
        $phone = strip_tags($data['phone'] ?? 'Not provided');
        $projectType = strip_tags($data['projectType'] ?? 'Not provided');
        $budget = strip_tags($data['budget'] ?? 'Not provided');
        $details = strip_tags($data['details'] ?? 'Not provided');

        // Database Credentials
        $host = "193.203.184.96";
        $user = "u182208818_dovetail_jp";
        $pass = "Jv1SKJI0ndla";
        $dbname = "u182208818_dovetail_next";

        // Save to Database
        try {
            $conn = new mysqli($host, $user, $pass, $dbname);
            if ($conn->connect_error) {
                throw new Exception("Connection failed: " . $conn->connect_error);
            }

            $stmt = $conn->prepare("INSERT INTO Enquiry (name, phone, projectType, budget, details, status, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, 'New', NOW(), NOW())");
            $stmt->bind_param("sssss", $name, $phone, $projectType, $budget, $details);
            $stmt->execute();
            $stmt->close();
            $conn->close();
        } catch (Exception $e) {
            // Log error but continue to send email
            error_log("DB Error: " . $e->getMessage());
        }

        // Email logic
        $to = "info@dovetailsolutions.in";
        $subject = "New Contact Form Submission from " . $name;
        
        $message = "
        <html>
        <head>
        <title>New Contact Form Submission</title>
        </head>
        <body>
        <h3 style='color: #367FC1;'>New Contact Form Submission</h3>
        <table style='width: 100%; border-collapse: collapse;'>
            <tr>
                <td style='padding: 8px; border: 1px solid #ddd; font-weight: bold;'>Name:</td>
                <td style='padding: 8px; border: 1px solid #ddd;'>$name</td>
            </tr>
            <tr>
                <td style='padding: 8px; border: 1px solid #ddd; font-weight: bold;'>Phone:</td>
                <td style='padding: 8px; border: 1px solid #ddd;'>$phone</td>
            </tr>
            <tr>
                <td style='padding: 8px; border: 1px solid #ddd; font-weight: bold;'>Project Type:</td>
                <td style='padding: 8px; border: 1px solid #ddd;'>$projectType</td>
            </tr>
            <tr>
                <td style='padding: 8px; border: 1px solid #ddd; font-weight: bold;'>Budget:</td>
                <td style='padding: 8px; border: 1px solid #ddd;'>$budget</td>
            </tr>
            <tr>
                <td style='padding: 8px; border: 1px solid #ddd; font-weight: bold;'>Details:</td>
                <td style='padding: 8px; border: 1px solid #ddd;'>$details</td>
            </tr>
        </table>
        </body>
        </html>
        ";

        $headers = "MIME-Version: 1.0" . "\r\n";
        $headers .= "Content-type:text/html;charset=UTF-8" . "\r\n";
        $headers .= "From: Dovetail Solutions <info@dovetailsolutions.in>" . "\r\n";

        if (mail($to, $subject, $message, $headers)) {
            http_response_code(200);
            echo json_encode(["message" => "Enquiry submitted successfully"]);
        } else {
            http_response_code(500);
            echo json_encode(["message" => "Server failed to send email"]);
        }
    } else {
        http_response_code(400);
        echo json_encode(["message" => "Invalid data received"]);
    }
} else {
    http_response_code(405);
    echo json_encode(["message" => "Method not allowed"]);
}
?>
