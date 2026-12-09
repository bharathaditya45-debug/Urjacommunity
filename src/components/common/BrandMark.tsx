interface BrandMarkProps {
  inverted?: boolean;
}

export function BrandMark({ inverted = false }: BrandMarkProps) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="28"
          height="28"
          rx="7"
          fill={inverted ? '#10B981' : '#0E3B2C'}
        />
        <path
          d="M8.5 18.5C8.5 12.977 12.977 8.5 18.5 8.5H19.5V9.5C19.5 15.023 15.023 19.5 9.5 19.5H8.5V18.5Z"
          fill={inverted ? '#09261C' : '#34D399'}
        />
        <path
          d="M9 19L15.5 12.5"
          stroke={inverted ? '#ECFDF5' : '#0E3B2C'}
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display text-lg font-bold tracking-tight whitespace-nowrap ${
          inverted ? 'text-white' : 'text-[#0E3B2C]'
        }`}
      >
        GREENPULSE
      </span>
    </span>
  );
}
