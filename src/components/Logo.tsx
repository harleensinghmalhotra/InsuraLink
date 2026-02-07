import { Link as LinkIcon, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LogoProps {
  light?: boolean;
  size?: 'sm' | 'md';
}

export default function Logo({ light = false, size = 'md' }: LogoProps) {
  const iconSize = size === 'sm' ? 20 : 28;

  return (
    <Link to="/" className="flex items-center gap-2 group" aria-label="Insuralink Services home">
      <div className="relative">
        <Shield
          size={iconSize}
          className={`transition-colors ${light ? 'text-gold-400' : 'text-teal-400'}`}
          strokeWidth={2.2}
        />
        <LinkIcon
          size={iconSize * 0.5}
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 transition-colors ${
            light ? 'text-white' : 'text-navy-700'
          }`}
          strokeWidth={2.5}
        />
      </div>
      <div className="flex flex-col leading-none">
        <span
          className={`font-heading font-bold tracking-tight transition-colors ${
            size === 'sm' ? 'text-lg' : 'text-xl'
          } ${light ? 'text-white' : 'text-navy-700'}`}
        >
          Insuralink
        </span>
        <span
          className={`font-heading font-medium tracking-wide transition-colors ${
            size === 'sm' ? 'text-[10px]' : 'text-xs'
          } ${light ? 'text-gold-400' : 'text-teal-400'}`}
        >
          SERVICES
        </span>
      </div>
    </Link>
  );
}
