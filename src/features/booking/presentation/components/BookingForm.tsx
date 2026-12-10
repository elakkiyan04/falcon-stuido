'use client';

import { useId } from 'react';
import { Button } from '@/shared/components/Button';
import { BOOKING_SERVICE_OPTIONS } from '../../domain/booking.types';
import { getTodayIsoDate } from '../../domain/booking.validation';
import { useBookingForm } from '../hooks/useBookingForm';
import styles from './BookingModal.module.css';

interface BookingFormProps {
  preselectedService: string;
  firstFieldRef: React.RefObject<HTMLInputElement | null>;
  onClose: () => void;
}

export function BookingForm({ preselectedService, firstFieldRef, onClose }: BookingFormProps) {
  const formId = useId();
  const minDate = getTodayIsoDate();

  const { values, errors, statusMessage, handleChange, handleSubmit } = useBookingForm({
    preselectedService,
    onSuccess: onClose,
  });

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor={`${formId}-fullName`} className={styles.label}>
            Full Name <span aria-hidden="true">*</span>
          </label>
          <input
            ref={firstFieldRef}
            id={`${formId}-fullName`}
            name="fullName"
            type="text"
            autoComplete="name"
            required
            placeholder="Your full name"
            value={values.fullName}
            onChange={handleChange}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? `${formId}-fullName-err` : undefined}
            className={`${styles.input} ${errors.fullName ? styles.inputError : ''}`}
          />
          {errors.fullName && (
            <p id={`${formId}-fullName-err`} className={styles.errorText} role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor={`${formId}-contactNumber`} className={styles.label}>
            Contact Number <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${formId}-contactNumber`}
            name="contactNumber"
            type="tel"
            autoComplete="tel"
            required
            placeholder="+1 555 000 0000"
            value={values.contactNumber}
            onChange={handleChange}
            aria-invalid={Boolean(errors.contactNumber)}
            aria-describedby={errors.contactNumber ? `${formId}-contactNumber-err` : undefined}
            className={`${styles.input} ${errors.contactNumber ? styles.inputError : ''}`}
          />
          {errors.contactNumber && (
            <p id={`${formId}-contactNumber-err`} className={styles.errorText} role="alert">
              {errors.contactNumber}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor={`${formId}-email`} className={styles.label}>
            Email Address <span className={styles.optional}>(Optional)</span>
          </label>
          <input
            id={`${formId}-email`}
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${formId}-email-err` : undefined}
            className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
          />
          {errors.email && (
            <p id={`${formId}-email-err`} className={styles.errorText} role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor={`${formId}-service`} className={styles.label}>
            Photography Service <span aria-hidden="true">*</span>
          </label>
          <select
            id={`${formId}-service`}
            name="service"
            required
            value={values.service}
            onChange={handleChange}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? `${formId}-service-err` : undefined}
            className={`${styles.select} ${errors.service ? styles.inputError : ''}`}
          >
            <option value="">Select a service</option>
            {BOOKING_SERVICE_OPTIONS.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          {errors.service && (
            <p id={`${formId}-service-err`} className={styles.errorText} role="alert">
              {errors.service}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor={`${formId}-eventDate`} className={styles.label}>
            Event Date <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${formId}-eventDate`}
            name="eventDate"
            type="date"
            min={minDate}
            required
            value={values.eventDate}
            onChange={handleChange}
            aria-invalid={Boolean(errors.eventDate)}
            aria-describedby={errors.eventDate ? `${formId}-eventDate-err` : undefined}
            className={`${styles.input} ${errors.eventDate ? styles.inputError : ''}`}
          />
          {errors.eventDate && (
            <p id={`${formId}-eventDate-err`} className={styles.errorText} role="alert">
              {errors.eventDate}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor={`${formId}-eventLocation`} className={styles.label}>
            Event Location <span aria-hidden="true">*</span>
          </label>
          <input
            id={`${formId}-eventLocation`}
            name="eventLocation"
            type="text"
            required
            placeholder="City or venue"
            value={values.eventLocation}
            onChange={handleChange}
            aria-invalid={Boolean(errors.eventLocation)}
            aria-describedby={errors.eventLocation ? `${formId}-eventLocation-err` : undefined}
            className={`${styles.input} ${errors.eventLocation ? styles.inputError : ''}`}
          />
          {errors.eventLocation && (
            <p id={`${formId}-eventLocation-err`} className={styles.errorText} role="alert">
              {errors.eventLocation}
            </p>
          )}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor={`${formId}-requirements`} className={styles.label}>
          Additional Requirements <span className={styles.optional}>(Optional)</span>
        </label>
        <textarea
          id={`${formId}-requirements`}
          name="additionalRequirements"
          rows={3}
          placeholder="Tell us about your vision, timeline, or special details..."
          value={values.additionalRequirements}
          onChange={handleChange}
          className={styles.textarea}
        />
      </div>

      {statusMessage && (
        <p className={styles.statusMessage} role="status">
          {statusMessage}
        </p>
      )}

      <div className={styles.actions}>
        <Button type="submit" fullWidth className={styles.submitButton}>
          BOOK VIA WHATSAPP
        </Button>
      </div>
    </form>
  );
}
