'use client';

import { useCallback, useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import type { BookingFormErrors, BookingFormValues } from '../../domain/booking.types';
import { validateBookingForm } from '../../domain/booking.validation';
import { buildWhatsAppBookingUrl } from '../../infrastructure/whatsapp.service';

const INITIAL_VALUES: BookingFormValues = {
  fullName: '',
  contactNumber: '',
  email: '',
  service: '',
  eventDate: '',
  eventLocation: '',
  additionalRequirements: '',
};

interface UseBookingFormOptions {
  preselectedService?: string;
  onSuccess?: () => void;
}

export function useBookingForm({ preselectedService = '', onSuccess }: UseBookingFormOptions) {
  const [values, setValues] = useState<BookingFormValues>({
    ...INITIAL_VALUES,
    service: preselectedService,
  });
  const [errors, setErrors] = useState<BookingFormErrors>({});
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setValues((prev) => ({ ...prev, service: preselectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService]);

  const handleChange = useCallback(
    (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      const field = name as keyof BookingFormValues;
      setValues((prev) => ({ ...prev, [field]: value }));
      setErrors((prev) => (prev[field] ? { ...prev, [field]: undefined } : prev));
      setStatusMessage(null);
    },
    []
  );

  const resetForm = useCallback(() => {
    setValues({ ...INITIAL_VALUES, service: preselectedService });
    setErrors({});
    setStatusMessage(null);
  }, [preselectedService]);

  const handleSubmit = useCallback(
    (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const validationErrors = validateBookingForm(values);

      if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
      }

      const { url, hasConfiguredNumber } = buildWhatsAppBookingUrl(values);

      if (!hasConfiguredNumber) {
        setStatusMessage(
          'WhatsApp number is not configured yet (set NEXT_PUBLIC_WHATSAPP_NUMBER). Opening WhatsApp with your message.'
        );
      } else {
        setStatusMessage(null);
      }

      window.open(url, '_blank', 'noopener,noreferrer');
      onSuccess?.();
    },
    [values, onSuccess]
  );

  return {
    values,
    errors,
    statusMessage,
    handleChange,
    handleSubmit,
    resetForm,
  };
}
