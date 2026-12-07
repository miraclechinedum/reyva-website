import Link from 'next/link';
import { ArrowUpRight, ArrowDownRight, ArrowDown, ArrowRight } from 'lucide-react';

const icons = {
  'up-right': ArrowUpRight,
  'down-right': ArrowDownRight,
  down: ArrowDown,
  right: ArrowRight
};

/**
 * Text link or pill button with a trailing arrow.
 * variant: "arrow" (underlined text link) | "text" | "dark" | "lime" | "outline"
 */
export default function ArrowLink({ href, children, variant = 'arrow', direction = 'up-right', className = '', ...rest }) {
  const Icon = icons[direction] || ArrowUpRight;
  const base =
    variant === 'arrow' ? 'arrow-link' : variant === 'text' ? 'text-link' : `button button-${variant}`;

  return (
    <Link href={href} className={`${base} ${className}`.trim()} {...rest}>
      <span className="link-label">{children}</span>
      <Icon className="link-icon" aria-hidden="true" strokeWidth={1.6} />
    </Link>
  );
}
