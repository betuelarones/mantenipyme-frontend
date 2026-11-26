import { useId } from 'react';
import type { SelectHTMLAttributes } from 'react';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: SelectOption[];
  placeholder?: string;
}

export function Select({
  label,
  error,
  options,
  placeholder,
  id,
  className = '',
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;

  return (
    <div className="grid gap-1.5">
      {label && (
        <label className="text-sm font-semibold text-slate" htmlFor={selectId}>
          {label}
        </label>
      )}
      <div className="relative">
        <select
          id={selectId}
          className={`min-h-11 w-full appearance-none rounded-xl border border-line bg-white px-3.5 pr-10 text-sm text-slate outline-none transition focus:border-terracotta focus:ring-2 focus:ring-terracotta/10 disabled:bg-cream ${className}`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${selectId}-error` : undefined}
          {...props}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted"
        />
      </div>
      {error && (
        <span
          className="text-xs font-medium text-[#a33326]"
          id={`${selectId}-error`}
        >
          {error}
        </span>
      )}
    </div>
  );
}
