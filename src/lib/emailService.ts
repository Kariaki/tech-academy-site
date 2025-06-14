
'use server';

import { Resend } from 'resend';

const resendApiKey = process.env.RESEND_API_KEY;
const defaultFromEmail = process.env.DEFAULT_FROM_EMAIL; // e.g., 'Academia <noreply@yourdomain.com>'

interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
  from?: string; // If you want to override the default from for specific emails
}

export async function sendEmail({ to, subject, html, from }: SendEmailParams): Promise<{ success: boolean; message: string; error?: any }> {
  if (!resendApiKey) {
    console.error('Resend API key is not configured. Email not sent.');
    return { success: false, message: 'Email service is not configured (missing API key).' };
  }
  if (!defaultFromEmail && !from) {
    console.error('Default FROM email is not configured, and no FROM address provided. Email not sent.');
    return { success: false, message: 'Email service is not configured (missing FROM email).' };
  }

  const resend = new Resend(resendApiKey);
  const fromAddress = from || defaultFromEmail!;

  try {
    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [to], // Resend expects an array for the 'to' field
      subject,
      html,
    });

    if (error) {
      console.error('Error sending email via Resend:', error);
      return { success: false, message: 'Failed to send email.', error };
    }

    console.log('Email sent successfully via Resend. Message ID:', data?.id);
    return { success: true, message: 'Email sent successfully.', error: null };
  } catch (exception: any) {
    console.error('Exception during email sending via Resend:', exception);
    return { success: false, message: 'An unexpected error occurred while sending email.', error: exception };
  }
}

// Example HTML template for registration confirmation
// export async function createRegistrationConfirmationEmailHtml(firstName: string, courseName: string): Promise<string> {
//   return `
//     <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
//       <div style="max-width: 600px; margin: 20px auto; padding: 20px; border: 1px solid #ddd; border-radius: 5px;">
//         <h1 style="font-size: 24px; color: #4F5B93; text-align: center;">Welcome to Academia, ${firstName}!</h1>
//         <p>Thank you for registering for the course: <strong>${courseName}</strong>.</p>
//         <p>We are thrilled to have you as part of our learning community. You can access your dashboard and course materials by logging into your account.</p>
//         <div style="text-align: center; margin: 20px 0;">
//           <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:9002'}/dashboard/learner" style="background-color: #4F5B93; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;">
//             Go to Your Dashboard
//           </a>
//         </div>
//         <p>If you have any questions, feel free to reply to this email or contact our support team.</p>
//         <p>Happy learning!</p>
//         <p>Best regards,<br/>The Academia Team</p>
//         <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
//         <p style="text-align: center; font-size: 12px; color: #777;">
//           You received this email because you registered an account on Academia.
//         </p>
//       </div>
//     </div>
//   `;
// }
