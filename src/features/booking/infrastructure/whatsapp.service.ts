import { siteConfig } from '@/config/site.config';
import type { BookingFormValues } from '../domain/booking.types';

export function buildWhatsAppBookingMessage(values: BookingFormValues): string {
  const emailValue = values.email.trim() || 'Not provided';
  const requirementsValue = values.additionalRequirements.trim() || 'None';

  return [
    'Hello Falcon Studio!',
    '',
    'I would like to book a photography session.',
    '',
    `Name: ${values.fullName.trim()}`,
    `Contact Number: ${values.contactNumber.trim()}`,
    `Email: ${emailValue}`,
    `Photography Service: ${values.service.trim()}`,
    `Event Date: ${values.eventDate.trim()}`,
    `Event Location: ${values.eventLocation.trim()}`,
    `Additional Requirements: ${requirementsValue}`,
    '',
    'Please provide further booking information.',
    '',
    'Thank you!',
  ].join('\n');
}

export function buildWhatsAppBookingUrl(values: BookingFormValues): {
  url: string;
  hasConfiguredNumber: boolean;
} {
  const sanitizedNumber = siteConfig.whatsappNumber.replace(/[^\d]/g, '');
  const encodedMessage = encodeURIComponent(buildWhatsAppBookingMessage(values));
  const target = sanitizedNumber ? sanitizedNumber : '';

  return {
    url: `https://wa.me/${target}?text=${encodedMessage}`,
    hasConfiguredNumber: sanitizedNumber.length > 0,
  };
}
