import { Button } from '@/components/ui/button';
import { WhatsAppIcon } from '@/components/icons/WhatsappIcon'; // Assuming you create this SVG icon
import Link from 'next/link';

const WHATSAPP_NUMBER = "1234567890"; // Replace with actual WhatsApp number with country code, e.g., 1XXXXXXXXXX for US
const WHATSAPP_MESSAGE = "Hello Baseten Africa! I'd like to know more about your courses.";

export function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <Link 
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact us on WhatsApp"
      className="fixed bottom-6 right-6 z-50"
    >
      <Button
        size="icon"
        className="rounded-full h-14 w-14 bg-[#25D366] hover:bg-[#1DAE52] shadow-lg"
        aria-label="Chat on WhatsApp"
      >
        <WhatsAppIcon className="h-7 w-7 text-white" />
      </Button>
    </Link>
  );
}
