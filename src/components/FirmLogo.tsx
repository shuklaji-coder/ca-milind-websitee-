import React from 'react';

interface FirmLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
  layout?: 'horizontal' | 'card';
  className?: string;
}

/**
 * Official GOTHAL & CO. identity preserving the original CA INDIA emblem
 * and lockup from the firm's supplied business card.
 */
export const FirmLogo: React.FC<FirmLogoProps> = ({
  variant = 'dark',
  compact = false,
  layout = 'horizontal',
  className = '',
}) => {
  const primaryText = variant === 'light' ? 'text-pearl' : 'text-navy';
  const secondaryText = variant === 'light' ? 'text-pearl/85' : 'text-charcoal/85';

  if (layout === 'card') {
    return (
      <div className={`inline-flex flex-col items-center select-none ${className}`}>
        <img
          src="/images/gothal-card-logo.png"
          alt="CA INDIA — GOTHAL & CO. Chartered Accountants"
          className="h-auto w-56 object-contain"
        />
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-3.5 select-none ${className}`}>
      {/* Original CA INDIA mark kept on clean Pearl frame so colours stay true per guidelines */}
      <div
        className={`flex shrink-0 items-center justify-center border border-gold/55 bg-pearl px-2 py-1.5 ${
          compact ? 'h-10 w-12' : 'h-12 w-14'
        }`}
      >
        <img
          src="/images/ca-india-mark.png"
          alt="CA INDIA"
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex flex-col leading-none">
        <span
          className={`font-serif font-semibold tracking-[0.12em] ${
            compact ? 'text-[15px] sm:text-[17px]' : 'text-[18px] sm:text-[21px]'
          } ${primaryText}`}
        >
          GOTHAL &amp; CO.
        </span>
        <span
          className={`mt-1.5 font-sans font-medium uppercase tracking-[0.22em] ${
            compact ? 'text-[8.5px] sm:text-[9px]' : 'text-[9.5px] sm:text-[10px]'
          } ${secondaryText}`}
        >
          Chartered Accountants
        </span>
      </div>
    </div>
  );
};
