import type { MotifId } from '../data/curriculum';

export type ExtendedMotifId =
  | MotifId
  | 'apple'
  | 'ball'
  | 'cat'
  | 'dog'
  | 'fish'
  | 'grapes'
  | 'igloo'
  | 'kite'
  | 'mango'
  | 'owl'
  | 'sun'
  | 'pomegranate'
  | 'lotus'
  | 'peacock'
  | 'rabbit'
  | 'tamarind'
  | 'sugarcane'
  | 'yarn'
  | 'flowerpot'
  | 'book'
  | 'banana';

interface WordMotifSvgProps {
  motif: ExtendedMotifId;
  className?: string;
}

export function WordMotifSvg({ motif, className = 'w-16 h-16' }: WordMotifSvgProps) {
  switch (motif) {
    case 'apple':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF2F2" />
          <path d="M40 24 C32 21 21 28 22 43 C23 56 32 63 40 61 C48 63 57 56 58 43 C59 28 48 21 40 24 Z" fill="#EF4444" stroke="#991B1B" strokeWidth="2.3" />
          <path d="M40 24 C40 19 42 15 45 13" stroke="#78350F" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M42 18 C48 15 53 18 53 22 C48 24 44 22 42 18 Z" fill="#22C55E" stroke="#15803D" strokeWidth="1.8" />
          <path d="M29 35 C29 31 32 29 34 29" stroke="#FCA5A5" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'ball':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#EFF8FF" />
          <circle cx="40" cy="40" r="21" fill="#F59E0B" stroke="#92400E" strokeWidth="2.3" />
          <path d="M24 27 C34 33 46 33 56 27" stroke="#DC2626" strokeWidth="4" strokeLinecap="round" />
          <path d="M24 53 C34 47 46 47 56 53" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
          <circle cx="40" cy="40" r="5" fill="#FEF3C7" stroke="#92400E" strokeWidth="1.8" />
        </svg>
      );

    case 'cat':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF7EC" />
          <path d="M24 34 L21 19 L34 27 Z M56 34 L59 19 L46 27 Z" fill="#FDBA74" stroke="#9A3412" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="40" cy="43" r="18" fill="#FED7AA" stroke="#9A3412" strokeWidth="2.2" />
          <circle cx="33" cy="40" r="2.5" fill="#1E293B" />
          <circle cx="47" cy="40" r="2.5" fill="#1E293B" />
          <path d="M37 46 L43 46 L40 49 Z" fill="#EC4899" />
          <path d="M18 44 H27 M18 49 H27 M53 44 H62 M53 49 H62" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'dog':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF7EC" />
          <ellipse cx="21" cy="42" rx="7" ry="14" fill="#B45309" stroke="#78350F" strokeWidth="2.2" />
          <ellipse cx="59" cy="42" rx="7" ry="14" fill="#B45309" stroke="#78350F" strokeWidth="2.2" />
          <circle cx="40" cy="41" r="17" fill="#FDE68A" stroke="#78350F" strokeWidth="2.2" />
          <circle cx="33" cy="38" r="2.6" fill="#1E293B" />
          <circle cx="47" cy="38" r="2.6" fill="#1E293B" />
          <ellipse cx="40" cy="46" rx="4" ry="3" fill="#1E293B" />
          <path d="M36 52 Q40 56 44 52" stroke="#991B1B" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'fish':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#EFF8FF" />
          <path d="M55 40 L66 29 V51 Z" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.2" strokeLinejoin="round" />
          <ellipse cx="38" cy="40" rx="20" ry="13" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.3" />
          <circle cx="28" cy="37" r="2.6" fill="#1E293B" />
          <path d="M38 30 C43 35 43 45 38 50" stroke="#0369A1" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'grapes':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#F5F3FF" />
          <path d="M40 16 V26 M40 20 C46 16 51 19 52 23" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="33" cy="32" r="7" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2" />
          <circle cx="47" cy="32" r="7" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2" />
          <circle cx="40" cy="41" r="7" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2" />
          <circle cx="31" cy="44" r="7" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2" />
          <circle cx="49" cy="44" r="7" fill="#7C3AED" stroke="#4C1D95" strokeWidth="2" />
          <circle cx="40" cy="54" r="7" fill="#8B5CF6" stroke="#4C1D95" strokeWidth="2" />
        </svg>
      );

    case 'igloo':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#EFF8FF" />
          <path d="M18 56 C18 35 28 24 40 24 C52 24 62 35 62 56 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.3" />
          <path d="M21 44 H59 M26 34 H54" stroke="#7DD3FC" strokeWidth="2" />
          <path d="M32 56 V44 C32 39 48 39 48 44 V56 Z" fill="#0369A1" />
        </svg>
      );

    case 'kite':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#EFF8FF" />
          <path d="M40 16 L58 36 L40 56 L22 36 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M40 16 L58 36 L40 36 Z" fill="#EF4444" />
          <path d="M40 16 V56 M22 36 H58" stroke="#92400E" strokeWidth="2" />
          <path d="M40 56 C44 62 36 66 42 70" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'mango':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF9C3" />
          <path d="M42 22 C54 24 58 40 50 53 C43 63 29 63 26 54 C24 47 28 32 42 22 Z" fill="#F59E0B" stroke="#B45309" strokeWidth="2.3" />
          <path d="M42 22 V15" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M42 18 C34 15 28 19 28 24 C34 25 39 22 42 18 Z" fill="#22C55E" stroke="#15803D" strokeWidth="1.8" />
        </svg>
      );

    case 'owl':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF7EC" />
          <ellipse cx="40" cy="44" rx="18" ry="20" fill="#B45309" stroke="#78350F" strokeWidth="2.2" />
          <circle cx="33" cy="36" r="7" fill="#FEF3C7" stroke="#78350F" strokeWidth="2" />
          <circle cx="47" cy="36" r="7" fill="#FEF3C7" stroke="#78350F" strokeWidth="2" />
          <circle cx="33" cy="36" r="3" fill="#1E293B" />
          <circle cx="47" cy="36" r="3" fill="#1E293B" />
          <path d="M37 43 L43 43 L40 48 Z" fill="#F59E0B" stroke="#78350F" strokeWidth="1.5" />
        </svg>
      );

    case 'sun':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF9C3" />
          <circle cx="40" cy="40" r="15" fill="#FACC15" stroke="#D97706" strokeWidth="2.4" />
          <path d="M40 15 V21 M40 59 V65 M15 40 H21 M59 40 H65 M22 22 L27 27 M53 53 L58 58 M58 22 L53 27 M27 53 L22 58" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
          <circle cx="35" cy="38" r="2" fill="#92400E" />
          <circle cx="45" cy="38" r="2" fill="#92400E" />
          <path d="M36 44 Q40 48 44 44" stroke="#92400E" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'pomegranate':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF2F2" />
          <path d="M35 23 L37 16 L40 20 L43 16 L45 23 Z" fill="#DC2626" stroke="#991B1B" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx="40" cy="44" r="19" fill="#DC2626" stroke="#991B1B" strokeWidth="2.3" />
          <circle cx="34" cy="42" r="2.2" fill="#FECACA" />
          <circle cx="44" cy="40" r="2.2" fill="#FECACA" />
          <circle cx="40" cy="48" r="2.2" fill="#FECACA" />
        </svg>
      );

    case 'lotus':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FDF2F8" />
          <ellipse cx="40" cy="56" rx="22" ry="6" fill="#4ADE80" stroke="#15803D" strokeWidth="2" />
          <path d="M40 22 C47 32 47 45 40 53 C33 45 33 32 40 22 Z" fill="#F472B6" stroke="#BE185D" strokeWidth="2" />
          <path d="M40 53 C28 48 22 39 24 30 C32 34 38 42 40 53 Z" fill="#F9A8D4" stroke="#BE185D" strokeWidth="2" />
          <path d="M40 53 C52 48 58 39 56 30 C48 34 42 42 40 53 Z" fill="#F9A8D4" stroke="#BE185D" strokeWidth="2" />
        </svg>
      );

    case 'peacock':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#ECFDF3" />
          <circle cx="40" cy="36" r="22" fill="#10B981" stroke="#047857" strokeWidth="2" />
          <circle cx="29" cy="27" r="3.5" fill="#0284C7" />
          <circle cx="40" cy="22" r="3.5" fill="#0284C7" />
          <circle cx="51" cy="27" r="3.5" fill="#0284C7" />
          <ellipse cx="40" cy="49" rx="9" ry="12" fill="#0284C7" stroke="#075985" strokeWidth="2" />
          <circle cx="40" cy="36" r="6" fill="#0369A1" />
          <path d="M45 36 L51 38 L45 40 Z" fill="#F59E0B" />
        </svg>
      );

    case 'rabbit':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#F1F5F9" />
          <ellipse cx="32" cy="24" rx="5.5" ry="13" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.2" />
          <ellipse cx="48" cy="24" rx="5.5" ry="13" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.2" />
          <circle cx="40" cy="45" r="16" fill="#FFFFFF" stroke="#64748B" strokeWidth="2.2" />
          <circle cx="34" cy="43" r="2.2" fill="#1E293B" />
          <circle cx="46" cy="43" r="2.2" fill="#1E293B" />
          <circle cx="40" cy="48" r="2.6" fill="#F472B6" />
        </svg>
      );

    case 'tamarind':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF7EC" />
          <path d="M24 44 C26 28 40 24 54 32 C60 36 58 48 48 48 C42 48 36 44 32 52 C28 58 22 54 24 44 Z" fill="#B45309" stroke="#78350F" strokeWidth="2.4" />
        </svg>
      );

    case 'sugarcane':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#ECFDF3" />
          <rect x="34" y="18" width="12" height="44" rx="4" fill="#84CC16" stroke="#3F6212" strokeWidth="2.2" />
          <path d="M34 32 H46 M34 46 H46" stroke="#3F6212" strokeWidth="2.2" />
          <path d="M46 24 C56 18 62 22 62 28" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );

    case 'yarn':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF2F2" />
          <circle cx="40" cy="40" r="18" fill="#F43F5E" stroke="#9F1239" strokeWidth="2.2" />
          <path d="M26 34 C36 28 48 30 55 38 M24 44 C35 38 46 41 56 48 M34 24 C32 36 36 48 44 56" stroke="#FDA4AF" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );

    case 'flowerpot':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#ECFDF3" />
          <path d="M26 42 H54 L50 61 H30 Z" fill="#EA580C" stroke="#9A3412" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M40 42 V24" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
          <circle cx="40" cy="23" r="6" fill="#F43F5E" stroke="#9F1239" strokeWidth="2" />
          <path d="M40 34 C32 30 28 34 30 38 M40 34 C48 30 52 34 50 38" stroke="#15803D" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );

    case 'book':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#EFF8FF" />
          <path d="M18 28 C28 24 36 26 40 31 C44 26 52 24 62 28 V54 C52 50 44 52 40 57 C36 52 28 50 18 54 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M40 31 V57" stroke="#0284C7" strokeWidth="2.2" />
        </svg>
      );

    case 'banana':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF9C3" />
          <path d="M22 50 C34 58 54 48 56 26 C50 38 36 44 22 50 Z" fill="#FACC15" stroke="#B45309" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
      );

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

    case 'pot':
      return (
        <svg viewBox="0 0 80 80" className={className} fill="none" aria-hidden="true">
          <circle cx="40" cy="40" r="36" fill="#FEF7EC" />
          <ellipse cx="40" cy="46" rx="18" ry="15" fill="#C2410C" stroke="#7C2D12" strokeWidth="2.3" />
          <rect x="30" y="25" width="20" height="7" rx="3" fill="#EA580C" stroke="#7C2D12" strokeWidth="2.2" />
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
