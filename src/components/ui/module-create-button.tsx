'use client';

import { useEffect, useState } from 'react';
import { CreateButton } from '@/components/ui/action-buttons';
import { PermissionGate } from '@/components/auth/permission-gate';
import { ClientOnly } from '@/components/ui/client-only';
import { submitFormPreset } from '@/lib/forms/form-preset-submit';
import { getFormPreset, type FormPresetId } from '@/lib/forms/modal-form-presets';
import { cn } from '@/lib/utils';

interface ModuleCreateButtonProps {
  preset: FormPresetId;
  children: React.ReactNode;
  className?: string;
  onSaved?: () => void;
}

/**
 * Standard create button with proper module-specific form fields (not generic Name/Notes).
 */
export function ModuleCreateButton({ preset, children, className, onSaved }: ModuleCreateButtonProps) {
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  const config = getFormPreset(preset);

  const fallback = (
    <button type="button" disabled suppressHydrationWarning className={cn('btn-gold flex items-center gap-2 self-start opacity-60', className)}>
      {children}
    </button>
  );

  if (!ready) {
    return <ClientOnly fallback={fallback}>{fallback}</ClientOnly>;
  }

  const button = (
    <CreateButton
      title={config.title}
      description={config.description}
      submitLabel={config.submitLabel ?? 'Save'}
      successMessage={config.successMessage}
      fields={config.getFields()}
      initialValues={config.getInitialValues?.()}
      validate={config.validate}
      className={className}
      onSubmit={(values) => {
        submitFormPreset(preset, values);
        onSaved?.();
      }}
    >
      {children}
    </CreateButton>
  );

  if (config.permission) {
    return (
      <ClientOnly fallback={fallback}>
        <PermissionGate permission={config.permission}>{button}</PermissionGate>
      </ClientOnly>
    );
  }

  return button;
}
