'use server';

import { z } from 'zod';

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Имя должно содержать не менее 2 символов." }),
  email: z.string().email({ message: "Пожалуйста, введите корректный email." }),
  message: z.string().min(10, { message: "Сообщение должно содержать не менее 10 символов." }),
});

export type ContactFormState = {
  message: string;
  status: 'success' | 'error' | 'idle';
};

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    const errorMessages = validatedFields.error.errors.map(e => e.message).join('\n');
    return {
      message: errorMessages,
      status: 'error',
    };
  }

  // Here you would typically send an email using a service like Resend, Nodemailer, or EmailJS.
  // For this example, we'll just simulate a successful submission.
  console.log('Form data submitted:');
  console.log(validatedFields.data);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    message: 'Спасибо за ваше сообщение! Мы свяжемся с вами в ближайшее время.',
    status: 'success',
  };
}


const bookingFormSchema = z.object({
  hotelName: z.string(),
  name: z.string().min(2, { message: "Имя должно содержать не менее 2 символов." }),
  email: z.string().email({ message: "Пожалуйста, введите корректный email." }),
  checkIn: z.string(),
  checkOut: z.string(),
  guests: z.coerce.number().min(1, { message: "Требуется как минимум 1 гость" }),
});

export type BookingFormState = {
  message: string;
  status: 'success' | 'error' | 'idle';
};


export async function submitBookingForm(
  prevState: BookingFormState,
  formData: FormData
): Promise<BookingFormState> {
  const validatedFields = bookingFormSchema.safeParse({
    hotelName: formData.get('hotelName'),
    name: formData.get('name'),
    email: formData.get('email'),
    checkIn: formData.get('checkIn'),
    checkOut: formData.get('checkOut'),
    guests: formData.get('guests'),
  });

  if (!validatedFields.success) {
    const errorMessages = validatedFields.error.errors.map(e => e.message).join('\n');
    return {
      message: errorMessages,
      status: 'error',
    };
  }
  
  // Basic date validation
  if (new Date(validatedFields.data.checkIn) >= new Date(validatedFields.data.checkOut)) {
    return {
      message: 'Дата выезда должна быть позже даты заезда.',
      status: 'error',
    };
  }

  console.log('Booking data submitted:');
  console.log(validatedFields.data);
  
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    message: `Спасибо, ${validatedFields.data.name}! Ваша заявка на бронирование в "${validatedFields.data.hotelName}" принята. Мы свяжемся с вами для подтверждения.`,
    status: 'success',
  };
}
