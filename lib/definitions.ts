import { z } from 'zod';

export const RequestServiceSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters.'),
    phone: z.string().min(10, 'Please enter a valid phone number.'),
    email: z.string().email('Please enter a valid email address.').optional().or(z.literal('')),
    serviceType: z.enum(['General Repair', 'Collision', 'Tires', 'Other'], {
        errorMap: () => ({ message: 'Please select a service type.' }),
    }),
    message: z.string().min(10, 'Please describe the service you need (at least 10 characters).'),
});

export type RequestServiceState = {
    errors?: {
        name?: string[];
        phone?: string[];
        email?: string[];
        serviceType?: string[];
        message?: string[];
    };
    message?: string | null;
    success?: boolean;
};
