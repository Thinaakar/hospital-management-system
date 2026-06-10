'use client';

import { cn } from '@/lib/utils';

type InputProps = React.InputHTMLAttributes<HTMLInputElement>;
type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;
type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement>;
type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

/** Input that tolerates browser-extension attributes (e.g. fdprocessedid) during hydration. */
export function SafeInput({ className, ...props }: InputProps) {
  return <input {...props} suppressHydrationWarning className={cn(className)} />;
}

export function SafeTextarea({ className, ...props }: TextareaProps) {
  return <textarea {...props} suppressHydrationWarning className={cn(className)} />;
}

export function SafeSelect({ className, ...props }: SelectProps) {
  return <select {...props} suppressHydrationWarning className={cn(className)} />;
}

export function SafeButton({ className, ...props }: ButtonProps) {
  return <button {...props} suppressHydrationWarning className={cn(className)} />;
}
