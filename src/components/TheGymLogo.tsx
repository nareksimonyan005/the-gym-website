interface TheGymLogoProps {
  ariaLabel: string;
  variant?: 'light' | 'dark';
}

export function TheGymLogo({ ariaLabel, variant = 'light' }: TheGymLogoProps) {
  const isDark = variant === 'dark';

  return (
    <a
      href="#top"
      aria-label={ariaLabel}
      className={`inline-flex flex-col items-start leading-none shrink-0 whitespace-nowrap select-none focus-visible:outline-2 focus-visible:outline-offset-4 ${
        isDark ? 'focus-visible:outline-[#C8A98A]' : 'focus-visible:outline-[#0E0E0E]'
      }`}
    >
      <span className="flex flex-col items-start">
        <span
          className={`text-[10px] font-semibold tracking-[0.26em] lowercase leading-none pl-[1px] ${
            isDark ? 'text-[#C8A98A]' : 'text-[#7A5C3E]'
          }`}
        >
          the
        </span>
        <span
          className={`text-[24px] font-extrabold tracking-[0.06em] leading-[0.95] mt-[1px] ${
            isDark ? 'text-[#FFFFFF]' : 'text-[#0E0E0E]'
          }`}
        >
          GYM
        </span>
      </span>
      <span
        className={`text-[8px] font-bold tracking-[0.22em] leading-none mt-[3px] pl-[1px] ${
          isDark ? 'text-[#F4F2EE]/72' : 'text-[#0E0E0E]/68'
        }`}
      >
        POWER PERFORMANCE
      </span>
    </a>
  );
}
