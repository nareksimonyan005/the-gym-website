import { MapPin, MessageCircle, Phone } from 'lucide-react';
import type { Translations } from '../i18n';

interface MobileBottomBarProps {
  t: Translations;
}

export function MobileBottomBar({ t }: MobileBottomBarProps) {
  return (
    <nav
      aria-label={t.mobileBar.ariaLabel}
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFFFF] border-t border-[#0E0E0E]/15 pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-3 h-[52px]">
        <a
          href={t.mobileBar.callHref}
          className="flex items-center justify-center gap-1.5 text-[13px] font-bold text-[#0E0E0E] border-r border-[#0E0E0E]/10 whitespace-nowrap hover:bg-[#F4F2EE] hover:text-[#7A5C3E] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0E0E0E]"
        >
          <Phone className="w-4 h-4 shrink-0 text-[#7A5C3E]" strokeWidth={2} aria-hidden="true" />
          <span>{t.mobileBar.call}</span>
        </a>
        <a
          href={t.mobileBar.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 text-[13px] font-bold text-[#0E0E0E] bg-[#C8A98A] whitespace-nowrap hover:bg-[#B8946F] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0E0E0E]"
        >
          <MessageCircle className="w-4 h-4 shrink-0" strokeWidth={2} aria-hidden="true" />
          <span>{t.mobileBar.whatsapp}</span>
        </a>
        <a
          href="#contact"
          className="flex items-center justify-center gap-1.5 text-[13px] font-bold text-[#0E0E0E] border-l border-[#0E0E0E]/10 whitespace-nowrap hover:bg-[#F4F2EE] hover:text-[#7A5C3E] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#0E0E0E]"
        >
          <MapPin className="w-4 h-4 shrink-0 text-[#7A5C3E]" strokeWidth={2} aria-hidden="true" />
          <span>{t.mobileBar.map}</span>
        </a>
      </div>
    </nav>
  );
}
