import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';

interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  label?: string;
  error?: string;
  hint?: string;
  prefix?: ReactNode;
}

export function Input({
  label,
  error,
  hint,
  prefix,
  id,
  className = '',
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="grid gap-1.5">
      {label && (
        <label
          className="text-sm font-semibold text-slate"
          htmlFor={inputId}
        >
          {label}
        </label>
      )}
      <div className="relative">
        {prefix && (
          <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted">
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          className={`min-h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-slate outline-none transition placeholder:text-muted/70 focus:border-terracotta focus:ring-2 focus:ring-terracotta/10 disabled:bg-cream ${prefix ? 'pl-10' : ''} ${className}`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : undefined}
          {...props}
        />
      </div>
      {error && (
        <span className="text-xs font-medium text-[#a33326]" id={`${inputId}-error`}>
          {error}
        </span>
      )}
      {!error && hint && <span className="text-xs text-muted">{hint}</span>}
    </div>
  );
}
