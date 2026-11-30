interface IconProps {
  className?: string;
  style?: React.CSSProperties;
}

export function HeartIcon({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} style={style} aria-hidden="true">
      <path d="M16 27.5C10 22.5 3.5 17.2 3.5 11.4 3.5 7.4 6.6 4.5 10.2 4.5c2.4 0 4.5 1.3 5.8 3.3 1.3-2 3.4-3.3 5.8-3.3 3.6 0 6.7 2.9 6.7 6.9 0 5.8-6.5 11.1-12.5 16.1z" fill="currentColor" />
    </svg>
  );
}

export function SparkleIcon({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path
        d="M12 2c.6 4.8 2.4 7.4 7.5 8-5.1.6-6.9 3.2-7.5 8-.6-4.8-2.4-7.4-7.5-8 5.1-.6 6.9-3.2 7.5-8z"
        fill="currentColor"
      />
      <circle cx="19.5" cy="4.5" r="1.1" fill="currentColor" opacity="0.7" />
      <circle cx="4.5" cy="18.5" r="0.9" fill="currentColor" opacity="0.55" />
    </svg>
  );
}

export function CameraIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={`camera ${className ?? ''}`} aria-hidden="true">
      <path
        d="M9 4.5 7.6 6.5H5A2.5 2.5 0 0 0 2.5 9v8A2.5 2.5 0 0 0 5 19.5h14a2.5 2.5 0 0 0 2.5-2.5V9A2.5 2.5 0 0 0 19 6.5h-2.6L15 4.5H9z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12.6" r="3.4" fill="none" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="18.4" cy="9.4" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function MusicOnIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M9 18.5V6.2l10-2v11.3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="6.5" cy="18.5" r="2.5" fill="currentColor" />
      <circle cx="16.5" cy="15.5" r="2.5" fill="currentColor" />
      <path d="M21.5 4.2c.9 1.1.9 2.6 0 3.7M4 21c-1.2-.9-1.2-2.4 0-3.3" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function MusicOffIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M9 18.5V6.2l10-2v11.3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="6.5" cy="18.5" r="2.5" fill="currentColor" />
      <circle cx="16.5" cy="15.5" r="2.5" fill="currentColor" />
      <path d="M3.5 3.5 20.5 20.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
