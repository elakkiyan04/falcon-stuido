export const BOOKING_SERVICE_OPTIONS = [
  'Wedding Photography',
  'Engagement / Couples',
  'Maternity / Newborn',
  'Extended Family',
  'Family Photography',
  'Portrait Photography',
  'Event Photography',
  'Cinematic Videography',
] as const;

export type BookingServiceOption = (typeof BOOKING_SERVICE_OPTIONS)[number];

export interface BookingFormValues {
  fullName: string;
  contactNumber: string;
  email: string;
  service: string;
  eventDate: string;
  eventLocation: string;
  additionalRequirements: string;
}

export type BookingFormErrors = Partial<Record<keyof BookingFormValues, string>>;

export interface BookingContextValue {
  isOpen: boolean;
  preselectedService: string;
  openBooking: (service?: string) => void;
  closeBooking: () => void;
}
