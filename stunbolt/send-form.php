<?php
// Your email
$to = "c.j.bull@stunbolt.com.au";

// Collect POST data safely
$firstName = htmlspecialchars($_POST['firstName'] ?? '');
$lastName = htmlspecialchars($_POST['lastName'] ?? '');
$email = htmlspecialchars($_POST['email'] ?? '');
$company = htmlspecialchars($_POST['company'] ?? '');
$budget = htmlspecialchars($_POST['budget'] ?? '');
$details = htmlspecialchars($_POST['details'] ?? '');

// Build the message
$subject = "New Inquiry from $firstName $lastName";
$message = "
Name: $firstName $lastName
Email: $email
Company: $company
Budget: $budget

Project Details:
$details
";

// Optional: Set headers
$headers = "From: $email" . "\r\n" .
           "Reply-To: $email" . "\r\n" .
           "X-Mailer: PHP/" . phpversion();

// Send it
if (mail($to, $subject, $message, $headers)) {
    echo "Thanks! We'll be in touch soon.";
} else {
    echo "Oops, something went wrong. Try again later.";
}
?>