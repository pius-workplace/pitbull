'use client';

import { usePathname } from 'next/navigation';
import { whatsappLink } from '@/lib/constants';
import { WhatsAppIcon } from '@/components/ui/WhatsAppIcon';

const messages: Record<string, string> = {
  '/': "Hello PITBULL Gym, I'd like to know more about joining.",
  '/about': "Hello PITBULL Gym, I'd like to know more about the gym.",
  '/services': "Hello PITBULL Gym, I'd like to ask about your training options.",
  '/training': "Hello PITBULL Gym, I'd like to ask about training.",
  '/coaches': "Hello PITBULL Gym, I'd like to ask about personal coaching.",
  '/why-pitbull': "Hello PITBULL Gym, I'd like to arrange a visit.",
  '/gallery': "Hello PITBULL Gym, I'd like to arrange a visit to see the space.",
  '/testimonials': "Hello PITBULL Gym, I'd like to know more about membership.",
  '/membership': "Hello PITBULL Gym, I'd like to enquire about membership options.",
  '/schedule': "Hello PITBULL Gym, I'd like to book a session from this week's schedule.",
  '/location': "Hello PITBULL Gym, I'd like directions to the gym.",
  '/contact': 'Hello PITBULL Gym, I have a question for the team.',
};

export function WhatsAppFloat() {
  const pathname = usePathname();
  const message =
    messages[pathname] ||
    (pathname.startsWith('/services/')
      ? "Hello PITBULL Gym, I'd like to ask about a training service."
      : messages['/']);

  return (
    <a
      className="whatsapp-float"
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with PITBULL on WhatsApp"
    >
      <span className="whatsapp-float__tooltip" aria-hidden="true">Chat with PITBULL</span>
      <span className="whatsapp-float__icon" aria-hidden="true">
        <WhatsAppIcon size={28} />
      </span>
    </a>
  );
}
