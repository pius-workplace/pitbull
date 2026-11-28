import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from 'react-icons/fa6';

/** Brand glyphs for the social profiles published in siteConfig. */
export function SocialIcon({
  label,
  size = 14,
}: {
  label: string;
  size?: number;
}) {
  switch (label) {
    case 'Instagram':
      return <FaInstagram size={size} aria-hidden="true" focusable="false" />;
    case 'Facebook':
      return <FaFacebookF size={size} aria-hidden="true" focusable="false" />;
    case 'TikTok':
      return <FaTiktok size={size} aria-hidden="true" focusable="false" />;
    case 'YouTube':
      return <FaYoutube size={size} aria-hidden="true" focusable="false" />;
    default:
      return null;
  }
}
