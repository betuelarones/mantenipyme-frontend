import { AlertCircle, RefreshCw } from 'lucide-react';
import { Button } from './Button';
import { Card } from './Card';

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <Card className="flex flex-col items-start gap-3 border-[#e7c7bd] bg-[#fffaf7]">
      <div className="flex items-center gap-2 font-semibold text-[#8c2f25]">
        <AlertCircle aria-hidden="true" className="size-5" />
        <span>No se pudo cargar la información</span>
      </div>
      <p className="text-sm leading-6 text-muted">{message}</p>
      {onRetry && (
        <Button onClick={onRetry} size="sm" variant="secondary">
          <RefreshCw aria-hidden="true" className="size-3.5" />
          Reintentar
        </Button>
      )}
    </Card>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
}

export function EmptyState({ title, description }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-line bg-white/55 px-5 py-12 text-center">
      <p className="font-semibold text-slate">{title}</p>
      <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-muted">
        {description}
      </p>
    </div>
  );
}
