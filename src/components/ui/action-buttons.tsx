'use client';

import Link from 'next/link';
import { useAppActions, type FormField } from '@/components/ui/app-action-provider';
import { cn } from '@/lib/utils';

interface BaseProps {
  children: React.ReactNode;
  className?: string;
}

interface CreateButtonProps extends BaseProps {
  title: string;
  description?: string;
  fields: FormField[];
  initialValues?: Record<string, string>;
  submitLabel?: string;
  successMessage: string;
  validate?: (values: Record<string, string>) => string | null;
  onSubmit?: (values: Record<string, string>) => void;
}

export function CreateButton({
  title,
  description,
  fields,
  initialValues,
  submitLabel,
  successMessage,
  validate,
  onSubmit,
  children,
  className,
}: CreateButtonProps) {
  const { openForm, toast } = useAppActions();

  return (
    <button
      type="button"
      suppressHydrationWarning
      className={cn('btn-gold flex items-center gap-2 self-start', className)}
      onClick={() =>
        openForm({
          title,
          description,
          fields,
          initialValues,
          submitLabel,
          validate,
          onSubmit: (values) => {
            onSubmit?.(values);
            toast(successMessage, 'success');
          },
        })
      }
    >
      {children}
    </button>
  );
}

interface SaveButtonProps extends BaseProps {
  successMessage: string;
}

export function SaveButton({ successMessage, children, className }: SaveButtonProps) {
  const { toast } = useAppActions();

  return (
    <button
      type="button"
      suppressHydrationWarning
      className={cn('btn-gold flex items-center gap-2', className)}
      onClick={() => toast(successMessage, 'success')}
    >
      {children}
    </button>
  );
}

interface ExportButtonProps extends BaseProps {
  filename: string;
  headers: string[];
  rows: string[][];
}

export function ExportButton({ filename, headers, rows, children, className }: ExportButtonProps) {
  const { exportCsv } = useAppActions();

  return (
    <button
      type="button"
      suppressHydrationWarning
      className={cn('btn-ghost flex items-center gap-2 text-xs border border-ivory-200/60 bg-white', className)}
      onClick={() => exportCsv(filename, headers, rows)}
    >
      {children}
    </button>
  );
}

interface ConfirmButtonProps extends BaseProps {
  title: string;
  message: string;
  confirmLabel?: string;
  successMessage: string;
  variant?: 'gold' | 'danger' | 'ghost';
  onConfirm?: () => void;
}

export function ConfirmButton({
  title,
  message,
  confirmLabel,
  successMessage,
  children,
  className,
  variant = 'gold',
  onConfirm,
}: ConfirmButtonProps) {
  const { confirm, toast } = useAppActions();

  const variantClass =
    variant === 'danger'
      ? 'bg-rose-600 text-white hover:bg-rose-700'
      : variant === 'ghost'
        ? 'btn-ghost'
        : 'btn-gold';

  return (
    <button
      type="button"
      suppressHydrationWarning
      className={cn(variantClass, 'flex items-center gap-2', className)}
      onClick={() =>
        confirm({
          title,
          message,
          confirmLabel,
          onConfirm: () => {
            onConfirm?.();
            toast(successMessage, 'success');
          },
        })
      }
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends BaseProps {
  href: string;
}

export function LinkButton({ href, children, className }: LinkButtonProps) {
  return (
    <Link href={href} className={cn('btn-gold flex items-center gap-2', className)}>
      {children}
    </Link>
  );
}

interface ActionButtonProps extends BaseProps {
  onClick: () => void;
  variant?: 'gold' | 'ghost';
}

export function ActionButton({ onClick, children, className, variant = 'ghost' }: ActionButtonProps) {
  return (
    <button
      type="button"
      suppressHydrationWarning
      className={cn(variant === 'gold' ? 'btn-gold' : 'btn-ghost', 'text-xs', className)}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
