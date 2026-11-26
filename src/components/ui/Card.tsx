import type { HTMLAttributes, ReactNode } from 'react';

interface CardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  as?: 'article' | 'section' | 'div';
}

export function Card({
  as: Element = 'section',
  className = '',
  children,
  ...props
}: CardProps) {
  return (
    <Element
      className={`rounded-2xl border border-line bg-white p-5 shadow-[0_6px_25px_rgba(27,42,48,0.035)] sm:p-6 ${className}`}
      {...props}
    >
      {children}
    </Element>
  );
}
