import type { FAQItem } from '../domain/faq.types';

export const FAQ_ITEMS: ReadonlyArray<FAQItem> = [
  {
    id: 'how-to-book',
    question: 'How do I book a photography session?',
    answer:
      'Click any Book Now button on this website to share your session details, preferred date, and location. Submitting the form opens WhatsApp with your structured inquiry so we can confirm availability and schedule your discovery call.',
  },
  {
    id: 'services-offered',
    question: 'What photography services do you offer?',
    answer:
      'Falcon Studio covers Wedding Photography, Engagement and Couples sessions, Maternity and Newborn, Extended Family, Family Photography, Portrait Photography, Event Photography, and Cinematic Videography.',
  },
  {
    id: 'customize-package',
    question: 'Can I customize my photography package?',
    answer:
      'Yes. Every story has a different rhythm and scope. During your discovery call, we tailor coverage hours, creative direction, and deliverables to match your celebration or session.',
  },
  {
    id: 'outdoor-photography',
    question: 'Do you provide outdoor photography?',
    answer:
      'Yes. We photograph both outdoor editorial locations—such as gardens, historic architecture, and natural landscapes—and indoor venues or home settings, planning around the best natural light.',
  },
  {
    id: 'travel-sessions',
    question: 'Do you travel for photography sessions?',
    answer:
      'Yes, travel and destination sessions are available upon request. Share your event location in the booking form and we will coordinate travel arrangements during your consultation.',
  },
  {
    id: 'delivery-timeline',
    question: 'How long does it take to receive my photographs?',
    answer:
      'Delivery timeframes depend on the session type and scope of editing. Estimated delivery details are discussed during your discovery call and confirmed when you reserve your date.',
  },
  {
    id: 'contact-studio',
    question: 'How can I contact Falcon Studio?',
    answer:
      'You can reach us directly through the Book Now modal, which connects you to Falcon Studio via WhatsApp with all of your session details pre-filled.',
  },
];
