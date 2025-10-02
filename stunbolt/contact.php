<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
  // Sanitize inputs
  $name    = htmlspecialchars(trim($_POST['name']));
  $email   = filter_var(trim($_POST['email']), FILTER_VALIDATE_EMAIL);
  $subject = htmlspecialchars(trim($_POST['subject']));
  $message = htmlspecialchars(trim($_POST['msg']));

  if (!$email) {
    die('Invalid email address.');
  }

  $to      = 'c.j.bull@stunboltwebdesign.com.au';
  $headers = "From: {$name} <{$email}>\r\n" .
             "Reply-To: {$email}\r\n" .
             "Content-Type: text/plain; charset=UTF-8\r\n";

  $body  = "Name: {$name}\n";
  $body .= "Email: {$email}\n";
  $body .= "Subject: {$subject}\n\n";
  $body .= "Message:\n{$message}\n";

  if (mail($to, $subject, $body, $headers)) {
    // Success – redirect back to the page with a flag
    header('Location: '.$_SERVER['HTTP_REFERER'].'?sent=1');
    exit;
  } else {
    echo "Sorry, something went wrong sending your message.";
  }
}
?>