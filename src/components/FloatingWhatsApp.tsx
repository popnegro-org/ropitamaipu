import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { whatsappGeneralMessage, whatsappLink } from '@/data/site';

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 80);

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    return () => window.removeEventListener('scroll', updateVisibility);
  }, []);

  if (!visible) return null;

  return (
    <a
      href={whatsappLink(whatsappGeneralMessage)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#009966] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#00875b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009966] sm:bottom-6 sm:right-6"
    >
      <MessageCircle size={25} strokeWidth={2.2} aria-hidden />
    </a>
  );
}
