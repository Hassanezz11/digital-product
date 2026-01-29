<!DOCTYPE html>
<html>
<head>
    <meta charset="utf-8">
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #f97316, #ea580c); color: white; padding: 20px; border-radius: 8px 8px 0 0; }
        .content { background: #f9fafb; padding: 20px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px; }
        .field { margin-bottom: 16px; }
        .label { font-weight: bold; color: #6b7280; font-size: 12px; text-transform: uppercase; letter-spacing: 0.5px; }
        .value { margin-top: 4px; color: #111827; }
        .message-box { background: white; padding: 16px; border-radius: 8px; border: 1px solid #e5e7eb; margin-top: 8px; white-space: pre-wrap; }
        .footer { margin-top: 20px; font-size: 12px; color: #9ca3af; text-align: center; }
    </style>
</head>
<body>
    <div class="header">
        <h2 style="margin:0;">New Contact Message</h2>
        <p style="margin:4px 0 0;opacity:0.9;">DigitalMarket Contact Form</p>
    </div>
    <div class="content">
        <div class="field">
            <div class="label">From</div>
            <div class="value">{{ $userName }} ({{ $userEmail }})</div>
        </div>
        <div class="field">
            <div class="label">Subject</div>
            <div class="value">{{ $contactMessage->subject }}</div>
        </div>
        <div class="field">
            <div class="label">Message</div>
            <div class="message-box">{{ $contactMessage->message }}</div>
        </div>
        <div class="field">
            <div class="label">Sent at</div>
            <div class="value">{{ $contactMessage->created_at->format('F j, Y g:i A') }}</div>
        </div>
    </div>
    <div class="footer">
        <p>This email was sent from the DigitalMarket contact form.</p>
        <p>You can reply directly to this email to respond to the user.</p>
    </div>
</body>
</html>
