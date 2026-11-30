import type { MotifId } from '../data/curriculum';

interface WordMotifSvgProps {
  motif: MotifId;
  className?: string;
}

export function WordMotifSvg({ motif, className = 'w-16 h-16' }: WordMotifSvgProps) {
  switch (motif) {
    case 'elephant':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#EBF4F0" />
          <ellipse cx="22" cy="40" rx="11" ry="15" fill="#94A3B8" stroke="#475569" strokeWidth="2.2" />
          <ellipse cx="58" cy="40" rx="11" ry="15" fill="#94A3B8" stroke="#475569" strokeWidth="2.2" />
          <circle cx="40" cy="39" r="17" fill="#CBD5E1" stroke="#475569" strokeWidth="2.2" />
          <path d="M40 44 C40 54 47 59 52 55 C54 53 53 50 50 50" stroke="#475569" strokeWidth="5.5" strokeLinecap="round" fill="none" />
          <path d="M40 44 C40 54 47 59 52 55 C54 53 53 50 50 50" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <circle cx="34" cy="36" r="2.5" fill="#1E293B" />
          <circle cx="46" cy="36" r="2.5" fill="#1E293B" />
          <path d="M35 26 Q40 22 45 26" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="40" cy="28" r="2" fill="#DC2626" />
        </svg>
      );

    case 'leaf':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#ECFDF3" />
          <path d="M18 58 C22 28 42 18 62 20 C60 44 46 60 18 58 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M16 61 L55 26" stroke="#14532D" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M32 46 L29 35 M42 38 L39 28 M36 43 L48 45" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'parrot':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#ECFDF3" />
          <path d="M26 56 L18 65 M50 56 L58 63" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="40" cy="44" rx="15" ry="18" fill="#22C55E" stroke="#15803D" strokeWidth="2.3" />
          <circle cx="42" cy="28" r="12" fill="#4ADE80" stroke="#15803D" strokeWidth="2.3" />
          <path d="M52 26 C59 26 60 34 53 35 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="45" cy="26" r="2.4" fill="#1C241E" />
          <path d="M31 44 C35 39 45 41 44 53 C36 54 31 50 31 44 Z" fill="#16A34A" />
        </svg>
      );

    case 'house':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF7EC" />
          <rect x="22" y="38" width="36" height="24" rx="2" fill="#FDE68A" stroke="#92400E" strokeWidth="2.3" />
          <path d="M15 40 L40 20 L65 40 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2.3" strokeLinejoin="round" />
          <rect x="35" y="47" width="10" height="15" rx="1.5" fill="#92400E" />
          <rect x="25" y="45" width="7" height="7" rx="1" fill="#BAE6FD" stroke="#92400E" strokeWidth="1.8" />
          <rect x="48" y="45" width="7" height="7" rx="1" fill="#BAE6FD" stroke="#92400E" strokeWidth="1.8" />
        </svg>
      );

    case 'tree':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#ECFDF3" />
          <rect x="35" y="44" width="10" height="20" rx="2" fill="#92400E" stroke="#78350F" strokeWidth="2" />
          <circle cx="40" cy="30" r="15" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" />
          <circle cx="28" cy="37" r="11" fill="#16A34A" stroke="#15803D" strokeWidth="2.2" />
          <circle cx="52" cy="37" r="11" fill="#16A34A" stroke="#15803D" strokeWidth="2.2" />
          <circle cx="34" cy="33" r="3" fill="#F59E0B" />
          <circle cx="46" cy="36" r="3" fill="#F59E0B" />
        </svg>
      );

    case 'palm':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#EFF8FF" />
          <path d="M39 64 Q42 46 40 31" stroke="#92400E" strokeWidth="6" strokeLinecap="round" />
          <path d="M40 30 C28 24 20 30 16 36" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <path d="M40 30 C30 18 22 18 18 22" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" />
          <path d="M40 30 C52 24 60 30 64 36" stroke="#15803D" strokeWidth="4" strokeLinecap="round" />
          <path d="M40 30 C50 18 58 18 62 22" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" />
          <circle cx="37" cy="34" r="3.5" fill="#78350F" />
          <circle cx="43" cy="34" r="3.5" fill="#78350F" />
        </svg>
      );

    case 'mother':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF7EC" />
          <circle cx="40" cy="30" r="13" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M27 29 C27 17 53 17 53 29 C48 24 32 24 27 29 Z" fill="#1E293B" />
          <circle cx="40" cy="27" r="1.8" fill="#DC2626" />
          <circle cx="35" cy="31" r="1.7" fill="#1E293B" />
          <circle cx="45" cy="31" r="1.7" fill="#1E293B" />
          <path d="M36 36 Q40 39 44 36" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          <path d="M22 62 C24 48 56 48 58 62 Z" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.2" />
          <path d="M29 50 L49 62" stroke="#D97706" strokeWidth="2.5" />
        </svg>
      );

    case 'rain':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#EFF8FF" />
          <path d="M24 42 H56 C61 42 64 38 64 34 C64 30 60 27 56 27 C55 21 49 17 42 17 C36 17 31 21 30 26 C24 26 19 30 19 35 C19 39 21 42 24 42 Z" fill="#93C5FD" stroke="#0284C7" strokeWidth="2.2" />
          <path d="M28 50 L25 58 M40 50 L37 58 M52 50 L49 58" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'chair':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF7EC" />
          <rect x="26" y="18" width="28" height="22" rx="3" fill="#D97706" stroke="#78350F" strokeWidth="2.3" />
          <rect x="24" y="40" width="32" height="7" rx="2" fill="#B45309" stroke="#78350F" strokeWidth="2.2" />
          <path d="M28 47 V63 M52 47 V63 M28 55 H52" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );

    case 'swing':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#ECFDF3" />
          <path d="M18 22 H62" stroke="#78350F" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M30 22 L27 53 M50 22 L53 53" stroke="#92400E" strokeWidth="2.4" />
          <rect x="22" y="52" width="36" height="7" rx="3" fill="#F59E0B" stroke="#92400E" strokeWidth="2.2" />
        </svg>
      );

    case 'chick':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF9C3" />
          <circle cx="40" cy="45" r="15" fill="#FACC15" stroke="#B45309" strokeWidth="2.2" />
          <circle cx="42" cy="30" r="11" fill="#FDE047" stroke="#B45309" strokeWidth="2.2" />
          <path d="M52 29 L59 32 L52 35 Z" fill="#F97316" stroke="#9A3412" strokeWidth="1.6" />
          <circle cx="45" cy="28" r="2" fill="#1E293B" />
          <path d="M36 60 V66 M44 60 V66" stroke="#B45309" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'star':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#EFF6FF" />
          <path d="M40 16 L46.8 30.8 L63 32.8 L51 43.8 L54.2 60 L40 52 L25.8 60 L29 43.8 L17 32.8 L33.2 30.8 Z" fill="#FBBF24" stroke="#B45309" strokeWidth="2.3" strokeLinejoin="round" />
        </svg>
      );

    case 'jackfruit':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#ECFDF3" />
          <path d="M40 16 V24" stroke="#78350F" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="40" cy="44" rx="17" ry="20" fill="#84CC16" stroke="#3F6212" strokeWidth="2.3" />
          <circle cx="34" cy="38" r="2" fill="#3F6212" />
          <circle cx="45" cy="38" r="2" fill="#3F6212" />
          <circle cx="39" cy="46" r="2" fill="#3F6212" />
          <circle cx="33" cy="52" r="2" fill="#3F6212" />
          <circle cx="46" cy="52" r="2" fill="#3F6212" />
        </svg>
      );

    case 'sweet':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF7EC" />
          <circle cx="40" cy="42" r="18" fill="#F59E0B" stroke="#B45309" strokeWidth="2.3" />
          <circle cx="34" cy="37" r="2.2" fill="#FEF3C7" />
          <circle cx="45" cy="39" r="2" fill="#FEF3C7" />
          <circle cx="38" cy="48" r="2.2" fill="#FEF3C7" />
          <circle cx="47" cy="47" r="1.8" fill="#15803D" />
        </svg>
      );

    case 'fly':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#EFF8FF" />
          <ellipse cx="30" cy="33" rx="11" ry="7" transform="rotate(-25 30 33)" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <ellipse cx="50" cy="33" rx="11" ry="7" transform="rotate(25 50 33)" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
          <ellipse cx="40" cy="44" rx="9" ry="12" fill="#334155" />
          <circle cx="37" cy="35" r="2.2" fill="#F8FAFC" />
          <circle cx="43" cy="35" r="2.2" fill="#F8FAFC" />
        </svg>
      );

    case 'salt':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#F1F5F9" />
          <path d="M22 44 H58 C56 56 49 62 40 62 C31 62 24 56 22 44 Z" fill="#B45309" stroke="#78350F" strokeWidth="2.2" />
          <path d="M25 44 C30 31 50 31 55 44 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
        </svg>
      );

    case 'mouse':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#F1F5F9" />
          <circle cx="28" cy="30" r="8" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <circle cx="52" cy="30" r="8" fill="#CBD5E1" stroke="#475569" strokeWidth="2" />
          <circle cx="40" cy="43" r="15" fill="#E2E8F0" stroke="#475569" strokeWidth="2.2" />
          <circle cx="35" cy="41" r="2" fill="#1E293B" />
          <circle cx="45" cy="41" r="2" fill="#1E293B" />
          <circle cx="40" cy="47" r="2.8" fill="#F43F5E" />
        </svg>
      );

    case 'camel':
    default:
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF7EC" />
          <path d="M24 58 V44 C24 37 31 32 36 32 C41 32 45 38 50 38 L56 26 H62 V31 L56 32 L54 46 V58 M31 58 V48 M46 58 V48" stroke="#B45309" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="#F59E0B" />
        </svg>
      );
  }
}
