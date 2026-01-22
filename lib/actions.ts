'use server';

import { RequestServiceSchema, type RequestServiceState } from './definitions';

export async function requestServiceAction(
    prevState: RequestServiceState,
    formData: FormData
): Promise<RequestServiceState> {
    const validatedFields = RequestServiceSchema.safeParse({
        name: formData.get('name'),
        phone: formData.get('phone'),
        email: formData.get('email'),
        serviceType: formData.get('serviceType'),
        message: formData.get('message'),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: 'Missing Fields. Failed to Send Request.',
        };
    }

    // Simulate API call or email sending
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log('Form submission received:', validatedFields.data);

    return {
        message: 'Success! Your request has been sent. We will contact you shortly.',
        success: true,
    };
}
