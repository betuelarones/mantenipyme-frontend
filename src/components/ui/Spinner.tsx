import { LoaderCircle } from 'lucide-react';

interface SpinnerProps {
  label?: string;
  compact?: boolean;
}

export function Spinner({
  label = 'Cargando información',
  compact = false,
}: SpinnerProps) {
  return (
    <div
      className={`flex items-center justify-center gap-3 text-sm text-muted ${compact ? 'py-4' : 'min-h-56 flex-col'}`}
      role="status"
    >
      <LoaderCircle
        aria-hidden="true"
        className={`${compact ? 'size-4' : 'size-7'} animate-spin text-terracotta`}
      />
      <span>{label}</span>
    </div>
  );
}
