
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
    console.log('attempting to send email');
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
