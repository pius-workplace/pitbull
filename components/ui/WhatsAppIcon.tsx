import { FaWhatsapp } from 'react-icons/fa6';

/** Authentic WhatsApp brand glyph used in every WhatsApp touchpoint. */
export function WhatsAppIcon({
  size = 16,
  className = '',
}: {
  size?: number;
  className?: string;
}) {
  return <FaWhatsapp size={size} className={className} aria-hidden="true" focusable="false" />;
}
