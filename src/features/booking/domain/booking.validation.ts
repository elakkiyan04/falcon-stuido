import type { BookingFormErrors, BookingFormValues } from './booking.types';

export function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function validateBookingForm(values: BookingFormValues): BookingFormErrors {
  const errors: BookingFormErrors = {};

  const fullName = values.fullName.trim();
  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const rawPhone = values.contactNumber.trim();
  const digitsOnly = rawPhone.replace(/[^\d]/g, '');
  if (!rawPhone) {
    errors.contactNumber = 'Please enter your contact number.';
  } else if (!/^[+\d\s().-]+$/.test(rawPhone) || digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.contactNumber = 'Please enter a valid phone number (7–15 digits).';
  }

  const email = values.email.trim();
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.service.trim()) {
    errors.service = 'Please select a photography service.';
  }

  const eventDate = values.eventDate.trim();
  if (!eventDate) {
    errors.eventDate = 'Please select an event date.';
  } else if (eventDate < getTodayIsoDate()) {
    errors.eventDate = 'Event date cannot be in the past.';
  }

  if (!values.eventLocation.trim()) {
    errors.eventLocation = 'Please enter the event location.';
  }

  return errors;
}
