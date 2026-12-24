interface BrandMarkProps {
  className?: string;
}

export function BrandMark({ className = 'w-8 h-8' }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="18" fill="url(#pitchline-mark-grad)" />
      <path
        d="M11 23.5L15.8 18.2L19.6 21.1L25 13.5"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 13.5H25V17.5"
        stroke="#ffffff"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="11" cy="23.5" r="2.2" fill="#bfe0ff" />
      <defs>
        <linearGradient
          id="pitchline-mark-grad"
          x1="4"
          y1="2"
          x2="32"
          y2="34"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#3898ff" />
          <stop offset="1" stopColor="#0a58ca" />
        </linearGradient>
      </defs>
    </svg>
  );
}
