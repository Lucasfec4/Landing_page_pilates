import type { LucideIcon } from 'lucide-react';
import { Image } from 'lucide-react';

interface PhotoPlaceholderProps {
  title: string;
  caption: string;
  aspectClassName?: string;
  icon?: LucideIcon;
}

export function PhotoPlaceholder({
  title,
  caption,
  aspectClassName = 'aspect-[16/10]',
  icon: Icon = Image,
}: PhotoPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`${title} — ${caption}`}
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden rounded-lg border border-line bg-green-soft/45 p-6 text-center ${aspectClassName}`}
    >
      {/* Architectural grid & oval lines in brand green & walnut brown */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 250"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full text-green-brand/20"
        preserveAspectRatio="none"
      >
        <line x1="0" y1="62" x2="400" y2="62" stroke="currentColor" strokeWidth="1" />
        <line x1="0" y1="188" x2="400" y2="188" stroke="currentColor" strokeWidth="1" />
        <line x1="80" y1="0" x2="80" y2="250" stroke="currentColor" strokeWidth="1" />
        <line x1="320" y1="0" x2="320" y2="250" stroke="currentColor" strokeWidth="1" />
        <ellipse cx="200" cy="125" rx="115" ry="52" stroke="#7F6E50" strokeOpacity="0.22" strokeWidth="1" />
      </svg>

      <div className="relative z-10 flex max-w-xs flex-col items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md border border-olive-sand bg-surface text-brown">
          <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-medium tracking-tight text-ink">{title}</p>
          <p className="text-xs leading-relaxed text-muted">{caption}</p>
        </div>
      </div>
    </div>
  );
}
