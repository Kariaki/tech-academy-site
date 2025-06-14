import { z } from 'zod';

export const registrationSchema = z.object({
  firstName: z.string().min(2, { message: 'First name must be at least 2 characters.' }),
  lastName: z.string().min(2, { message: 'Last name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phoneNumber: z.string().min(10, { message: 'Phone number must be at least 10 digits.' }).optional().or(z.literal('')),
  // You can add course selection here later if needed
  // courseId: z.string().optional(), 
});

export type RegistrationFormData = z.infer<typeof registrationSchema>;
