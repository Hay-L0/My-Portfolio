interface SkillMarkProps {
  id: string;
  size?: number;
  className?: string;
}

/**
 * Crisp geometric vector marks representing each major skill inside the
 * interactive Solar System, unified in our editorial monochrome + crimson palette.
 */
export function SkillMark({ id, size = 24, className = '' }: SkillMarkProps) {
  switch (id) {
    case 'react':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="2.2" fill="#D91E18" />
          <ellipse cx="14" cy="14" rx="11" ry="4.4" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="14" cy="14" rx="11" ry="4.4" transform="rotate(60 14 14)" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="14" cy="14" rx="11" ry="4.4" transform="rotate(120 14 14)" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'nextjs':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="11" stroke="currentColor" strokeWidth="1.5" />
          <path d="M9.5 18.8V9.2L19.5 21.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
          <path d="M18.2 9.2V14.8" stroke="#D91E18" strokeWidth="1.8" strokeLinecap="square" />
        </svg>
      );

    case 'typescript':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="22" height="22" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7.5 11.5H13.5M10.5 11.5V19.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="square" />
          <path d="M20.2 12.6C19.6 11.7 18.6 11.3 17.5 11.3C16.1 11.3 15.1 12.1 15.1 13.2C15.1 14.4 16.1 14.9 17.6 15.3C19.2 15.7 20.3 16.3 20.3 17.6C20.3 18.9 19.2 19.7 17.5 19.7C16.2 19.7 15.1 19.1 14.6 18.2" stroke="#D91E18" strokeWidth="1.8" strokeLinecap="square" />
        </svg>
      );

    case 'tailwind':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M7.5 12.2C8.4 9.5 10.6 8.2 13.2 8.2C16.5 8.2 17.3 10.8 19.2 11.2C20.4 11.4 21.6 10.8 22.5 9.6C21.6 12.3 19.4 13.6 16.8 13.6C13.5 13.6 12.7 11 10.8 10.6C9.6 10.4 8.4 11 7.5 12.2Z"
            fill="currentColor"
          />
          <path
            d="M5.5 18.4C6.4 15.7 8.6 14.4 11.2 14.4C14.5 14.4 15.3 17 17.2 17.4C18.4 17.6 19.6 17 20.5 15.8C19.6 18.5 17.4 19.8 14.8 19.8C11.5 19.8 10.7 17.2 8.8 16.8C7.6 16.6 6.4 17.2 5.5 18.4Z"
            fill="#D91E18"
          />
        </svg>
      );

    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M14 4C10 4 10 6.8 10 8.5V11H16.5V12.2H8.5C6.1 12.2 4.5 13.8 4.5 16.5C4.5 19.1 5.9 20.5 8 20.5H10V17.4C10 15.1 11.7 13.6 14.2 13.6H18.5C20.2 13.6 21.5 12.3 21.5 10.6V7.5C21.5 5.4 18.8 4 14 4Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 24C18 24 18 21.2 18 19.5V17H11.5V15.8H19.5C21.9 15.8 23.5 14.2 23.5 11.5C23.5 8.9 22.1 7.5 20 7.5H18V10.6C18 12.9 16.3 14.4 13.8 14.4H9.5C7.8 14.4 6.5 15.7 6.5 17.4V20.5C6.5 22.6 9.2 24 14 24Z" stroke="#D91E18" strokeWidth="1.5" />
          <circle cx="12.2" cy="7.8" r="1.1" fill="currentColor" />
          <circle cx="15.8" cy="20.2" r="1.1" fill="#D91E18" />
        </svg>
      );

    case 'fastapi':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <circle cx="14" cy="14" r="10.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15.4 6.2L9.2 15.1H13.7L12.6 21.8L18.8 12.9H14.3L15.4 6.2Z" fill="#D91E18" />
        </svg>
      );

    case 'springboot':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M14 3.5L23.5 9V19L14 24.5L4.5 19V9L14 3.5Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M14 9V15.2" stroke="#D91E18" strokeWidth="2" strokeLinecap="square" />
          <path d="M10.4 10.9C8.8 12.1 8.3 14.4 9.2 16.3C10.2 18.2 12.2 19.3 14.2 19.2C16.9 19 19 16.8 19 14.1C19 12.8 18.5 11.7 17.6 10.9" stroke="currentColor" strokeWidth="1.7" strokeLinecap="square" />
        </svg>
      );

    case 'nodejs':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M14 3.5L23 8.7V19.3L14 24.5L5 19.3V8.7L14 3.5Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.5 17.5V10.5L17.5 17.5V10.5" stroke="#D91E18" strokeWidth="1.9" strokeLinecap="square" strokeLinejoin="miter" />
        </svg>
      );

    case 'rag':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path d="M14 5L23 10L14 15L5 10L14 5Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5 14.5L14 19.5L23 14.5" stroke="#D91E18" strokeWidth="1.7" />
          <path d="M5 19L14 24L23 19" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );

    case 'gemini':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M14 3C14.7 9.4 18.6 13.3 25 14C18.6 14.7 14.7 18.6 14 25C13.3 18.6 9.4 14.7 3 14C9.4 13.3 13.3 9.4 14 3Z"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <circle cx="14" cy="14" r="2.2" fill="#D91E18" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <ellipse cx="14" cy="7.5" rx="8.5" ry="3.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5.5 7.5V14C5.5 15.8 9.3 17.2 14 17.2C18.7 17.2 22.5 15.8 22.5 14V7.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M5.5 14V20.5C5.5 22.3 9.3 23.7 14 23.7C18.7 23.7 22.5 22.3 22.5 20.5V14" stroke="#D91E18" strokeWidth="1.6" />
        </svg>
      );

    case 'supabase':
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <path
            d="M15.4 3.8L5.8 15.4H13.8L12.6 24.2L22.2 12.6H14.2L15.4 3.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="miter"
          />
          <path d="M14.2 12.6H22.2L12.6 24.2" fill="#D91E18" fillOpacity="0.85" />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
          <rect x="7" y="7" width="14" height="14" stroke="currentColor" strokeWidth="1.6" />
          <rect x="11" y="11" width="6" height="6" fill="#D91E18" />
        </svg>
      );
  }
}
