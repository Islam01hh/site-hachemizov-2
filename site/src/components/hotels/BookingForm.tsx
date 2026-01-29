'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { format } from 'date-fns';
import { ru } from 'date-fns/locale';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { submitBookingForm, type BookingFormState } from '@/app/actions';
import { Send, Loader2, CalendarIcon, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

const bookingFormSchema = z.object({
  hotelName: z.string(),
  hotelId: z.string(),
  name: z.string().min(2, { message: "Имя должно содержать не менее 2 символов." }),
  email: z.string().email({ message: "Пожалуйста, введите корректный email." }),
  dates: z.object({
    from: z.date({ required_error: 'Выберите дату заезда.'}),
    to: z.date({ required_error: 'Выберите дату выезда.'}),
  }),
  guests: z.coerce.number().min(1, { message: "Выберите количество гостей." }),
}).refine(data => data.dates.to > data.dates.from, {
  message: 'Дата выезда должна быть позже даты заезда.',
  path: ['dates'],
});


type BookingFormValues = z.infer<typeof bookingFormSchema>;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Отправка...
        </>
      ) : (
        <>
          Отправить заявку <Send className="ml-2 h-4 w-4" />
        </>
      )}
    </Button>
  );
}

interface BookingFormProps {
    hotelName: string;
    hotelId: string;
    onBookingSuccess: () => void;
}

export function BookingForm({ hotelName, hotelId, onBookingSuccess }: BookingFormProps) {
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const [isCalendarOpen, setCalendarOpen] = useState(false);

  const initialState: BookingFormState = { message: '', status: 'idle' };
  const [state, formAction] = useFormState(submitBookingForm, initialState);

  const form = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      hotelName,
      hotelId,
      name: '',
      email: '',
      guests: 1,
    },
  });

  useEffect(() => {
    if (state.status === 'success') {
      toast({
        title: 'Успешно!',
        description: state.message,
      });
      form.reset();
      formRef.current?.reset();
      onBookingSuccess();
    } else if (state.status === 'error') {
      toast({
        title: 'Ошибка',
        description: state.message,
        variant: 'destructive',
      });
    }
  }, [state, toast, form, onBookingSuccess]);

  const handleFormAction = (formData: FormData) => {
    const dates = form.getValues('dates');
    if (dates?.from) {
      formData.set('checkIn', dates.from.toISOString());
    }
    if (dates?.to) {
      formData.set('checkOut', dates.to.toISOString());
    }
    formAction(formData);
  }

  return (
    <Form {...form}>
      <form
        ref={formRef}
        action={handleFormAction}
        className="space-y-4"
      >
        <input type="hidden" {...form.register('hotelName')} />
        <input type="hidden" {...form.register('hotelId')} />

        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Ваше имя</FormLabel>
              <FormControl>
                <Input placeholder="Иван" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="example@email.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
       
        <FormField
            control={form.control}
            name="dates"
            render={({ field }) => (
            <FormItem className="flex flex-col">
                <FormLabel>Даты проживания</FormLabel>
                <Popover open={isCalendarOpen} onOpenChange={setCalendarOpen}>
                <PopoverTrigger asChild>
                    <FormControl>
                    <Button
                        variant={"outline"}
                        className={cn(
                        "w-full justify-start text-left font-normal",
                        !field.value?.from && "text-muted-foreground"
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {field.value?.from ? (
                        field.value.to ? (
                            <>
                            {format(field.value.from, "dd LLL y", { locale: ru })} -{' '}
                            {format(field.value.to, "dd LLL y", { locale: ru })}
                            </>
                        ) : (
                            format(field.value.from, "dd LLL y", { locale: ru })
                        )
                        ) : (
                        <span>Выберите даты</span>
                        )}
                    </Button>
                    </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                        initialFocus
                        mode="range"
                        defaultMonth={field.value?.from}
                        selected={{ from: field.value?.from, to: field.value?.to }}
                        onSelect={(range) => {
                            field.onChange(range);
                            if (range?.from && range?.to) {
                                setCalendarOpen(false);
                            }
                        }}
                        numberOfMonths={1}
                        disabled={{ before: new Date() }}
                    />
                </PopoverContent>
                </Popover>
                <FormMessage />
            </FormItem>
            )}
        />

        <FormField
        control={form.control}
        name="guests"
        render={({ field }) => (
            <FormItem>
            <FormLabel>Количество гостей</FormLabel>
            <FormControl>
                <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input type="number" min="1" placeholder="2" {...field} className="pl-9" />
                </div>
            </FormControl>
            <FormMessage />
            </FormItem>
        )}
        />
        
        <SubmitButton />
      </form>
    </Form>
  );
}