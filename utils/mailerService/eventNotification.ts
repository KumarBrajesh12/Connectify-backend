import nodemailer from 'nodemailer';
import cron from 'node-cron';

// Function to send email notification
const sendEmailNotification = async (recipientEmail: string, eventName: string) => {
    // Create a nodemailer transporter using your email service provider credentials
    const transporter = await nodemailer.createTransport({
        host: 'smtp.ethereal.email',
        port: 587, 
        auth: {
            user: 'ida.eichmann@ethereal.email',
            pass: 'tM8PWnEmFsAMvY4tdE'
        }
    });

    const htmlContent = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Event Reminder</title>
        <style>
            /* Your CSS styles here */
        </style>
    </head>
    <body>
        <div class="container">
            <h2>Event Reminder</h2>
            <p>Dear attendee,</p>
            <p>The event "<strong>${eventName}</strong>" is starting in 30 minutes. We hope you enjoy it!</p>
            <p>Best regards,<br>The Event Team</p>
        </div>
    </body>
    </html>
`;

    // Email content
    const mailOptions = {
        from: 'ida.eichmann@ethereal.email',
        to: recipientEmail,
        subject: `Event Reminder: ${eventName}`,
        html: htmlContent
    };

    // Send email
    try {
        await transporter.sendMail(mailOptions);
        console.log('Email notification sent successfully');
    } catch (error) {
        console.error('Error sending email notification:', error);
    }
};

// Schedule email notifications 30 minutes before the event starts
export const scheduleEmailNotifications = (eventName: string, attendeeEmails: string[]) => {
    // Schedule the cron job to run every 30 minutes before the event starts
    // cron.schedule('*/30 * * * *', async () => {
        // Iterate over attendee emails and send notifications
        for (const email of attendeeEmails) {
            sendEmailNotification(email, eventName);
        }
    // });
};

// Call the function to schedule email notifications
// const eventName = 'Networking Event';
// const attendeeEmails = ['kumarbrajesh6264@gmail.com', 'rohityadav96980@gmail.com']; // Replace with actual attendee emails
// scheduleEmailNotifications(eventName, attendeeEmails);
