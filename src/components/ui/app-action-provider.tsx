'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

type ToastType = 'success' | 'error' | 'info';

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

export interface FormField {
  name: string;
  label: string;
  type?: 'text' | 'email' | 'tel' | 'textarea' | 'number' | 'select' | 'password' | 'date';
  placeholder?: string;
  required?: boolean;
  options?: string[];
}

interface FormModalState {
  open: boolean;
  title: string;
  description?: string;
  fields: FormField[];
  submitLabel: string;
  validate?: (values: Record<string, string>) => string | null;
  onSubmit?: (values: Record<string, string>) => void;
}

interface ConfirmState {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  onConfirm?: () => void;
}

interface AppActionsContextValue {
  toast: (message: string, type?: ToastType) => void;
  openForm: (options: {
    title: string;
    description?: string;
    fields?: FormField[];
    initialValues?: Record<string, string>;
    submitLabel?: string;
    validate?: (values: Record<string, string>) => string | null;
    onSubmit?: (values: Record<string, string>) => void;
  }) => void;
  confirm: (options: {
    title: string;
    message: string;
    confirmLabel?: string;
    onConfirm?: () => void;
  }) => void;
  exportCsv: (filename: string, headers: string[], rows: string[][]) => void;
}

const AppActionsContext = createContext<AppActionsContextValue | null>(null);

export function useAppActions() {
  const ctx = useContext(AppActionsContext);
  if (!ctx) throw new Error('useAppActions must be used within AppActionProvider');
  return ctx;
}

const toastIcons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle2 size={18} className="text-success shrink-0" />,
  error: <AlertCircle size={18} className="text-error shrink-0" />,
  info: <Info size={18} className="text-blue-500 shrink-0" />,
};

const toastStyles: Record<ToastType, string> = {
  success: 'border-success/20 bg-success-50',
  error: 'border-error/20 bg-error-50',
  info: 'border-blue-200 bg-blue-50',
};

export function AppActionProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [form, setForm] = useState<FormModalState>({
    open: false,
    title: '',
    fields: [],
    submitLabel: 'Save',
  });
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirm, setConfirm] = useState<ConfirmState>({
    open: false,
    title: '',
    message: '',
    confirmLabel: 'Confirm',
  });

  const toast = useCallback((message: string, type: ToastType = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  }, []);

  const openForm = useCallback(
    (options: {
      title: string;
      description?: string;
      fields?: FormField[];
      initialValues?: Record<string, string>;
      submitLabel?: string;
      validate?: (values: Record<string, string>) => string | null;
      onSubmit?: (values: Record<string, string>) => void;
    }) => {
      const fields = options.fields ?? [];
      if (!fields.length) {
        console.warn('[AppActionProvider] openForm called without fields for:', options.title);
      }
      const defaults = Object.fromEntries(fields.map((f) => [f.name, options.initialValues?.[f.name] ?? '']));
      setFormValues(defaults);
      setFormError(null);
      setIsSubmitting(false);
      setForm({
        open: true,
        title: options.title,
        description: options.description,
        fields,
        submitLabel: options.submitLabel ?? 'Save',
        validate: options.validate,
        onSubmit: options.onSubmit,
      });
    },
    [],
  );

  const closeForm = useCallback(() => {
    setForm((prev) => ({ ...prev, open: false }));
    setFormError(null);
    setIsSubmitting(false);
  }, []);

  const confirmAction = useCallback(
    (options: {
      title: string;
      message: string;
      confirmLabel?: string;
      onConfirm?: () => void;
    }) => {
      setConfirm({
        open: true,
        title: options.title,
        message: options.message,
        confirmLabel: options.confirmLabel ?? 'Confirm',
        onConfirm: options.onConfirm,
      });
    },
    [],
  );

  const closeConfirm = useCallback(() => {
    setConfirm((prev) => ({ ...prev, open: false }));
  }, []);

  const exportCsv = useCallback(
    (filename: string, headers: string[], rows: string[][]) => {
      const csv = [headers.join(','), ...rows.map((r) => r.map((c) => `"${c.replace(/"/g, '""')}"`).join(','))].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
      toast(`${filename} downloaded`, 'success');
    },
    [toast],
  );

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const fd = new FormData(e.currentTarget);
    const values: Record<string, string> = {};
    for (const field of form.fields) {
      values[field.name] = String(fd.get(field.name) ?? formValues[field.name] ?? '').trim();
    }
    setFormValues(values);

    for (const field of form.fields) {
      if (field.required && !values[field.name]) {
        const message = `${field.label} is required`;
        setFormError(message);
        toast(message, 'error');
        return;
      }
    }

    const validationError = form.validate?.(values);
    if (validationError) {
      setFormError(validationError);
      toast(validationError, 'error');
      return;
    }

    setFormError(null);
    setIsSubmitting(true);

    try {
      form.onSubmit?.(values);
      closeForm();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setFormError(message);
      toast(message, 'error');
      setIsSubmitting(false);
    }
  };

  const handleConfirm = () => {
    confirm.onConfirm?.();
    closeConfirm();
  };

  useEffect(() => {
    if (!form.open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeForm();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [form.open, closeForm]);

  const setFieldValue = (name: string, value: string) => {
    setFormValues((v) => ({ ...v, [name]: value }));
    setFormError(null);
  };

  useEffect(() => {
    const modalOpen = form.open || confirm.open;
    if (modalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [form.open, confirm.open]);

  const renderField = (field: FormField) => {
    const value = formValues[field.name] ?? '';

    if (field.type === 'textarea') {
      return (
        <textarea
          name={field.name}
          value={value}
          suppressHydrationWarning
          onChange={(e) => setFieldValue(field.name, e.target.value)}
          onInput={(e) => setFieldValue(field.name, e.currentTarget.value)}
          placeholder={field.placeholder}
          rows={3}
          className="input-premium resize-none w-full"
        />
      );
    }

    if (field.type === 'select') {
      return (
        <select
          name={field.name}
          value={value}
          suppressHydrationWarning
          onChange={(e) => setFieldValue(field.name, e.target.value)}
          className="input-premium w-full"
        >
          <option value="">{field.placeholder ?? 'Select an option'}</option>
          {(field.options ?? []).map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      );
    }

    return (
      <input
        name={field.name}
        type={field.type === 'password' ? 'password' : field.type === 'date' ? 'date' : (field.type ?? 'text')}
        value={value}
        suppressHydrationWarning
        onChange={(e) => setFieldValue(field.name, e.target.value)}
        onInput={(e) => setFieldValue(field.name, e.currentTarget.value)}
        placeholder={field.placeholder}
        className="input-premium w-full"
        autoComplete={field.type === 'password' ? 'new-password' : undefined}
      />
    );
  };

  return (
    <AppActionsContext.Provider value={{ toast, openForm, confirm: confirmAction, exportCsv }}>
      {children}

      {/* Toasts */}
      <div className="fixed bottom-6 right-6 z-[300] flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              className={cn(
                'flex items-center gap-3 px-4 py-3 rounded-xl border shadow-glass-lg backdrop-blur-md pointer-events-auto min-w-[260px] max-w-sm',
                toastStyles[t.type],
              )}
            >
              {toastIcons[t.type]}
              <p className="text-sm font-heading font-medium text-primary">{t.message}</p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Form modal */}
      <AnimatePresence>
        {form.open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-[200]"
              onClick={closeForm}
            />
            <div className="fixed inset-0 z-[201] flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 24, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className={cn(
                  'pointer-events-auto w-full sm:mx-4',
                  form.fields.length > 6 ? 'sm:max-w-xl' : 'sm:max-w-md',
                )}
                onClick={(e) => e.stopPropagation()}
              >
                <div className="glass-premium rounded-t-2xl sm:rounded-2xl shadow-glass-xl flex flex-col max-h-[92vh] sm:max-h-[min(90vh,640px)] overflow-hidden">
                  <div className="shrink-0 flex items-center justify-between px-5 sm:px-6 py-4 border-b border-ivory-200/40">
                    <div className="min-w-0 pr-4">
                      <h3 className="font-display font-bold text-primary">{form.title}</h3>
                      {form.description && (
                        <p className="text-xs text-ivory-500 font-heading mt-0.5 whitespace-pre-line">{form.description}</p>
                      )}
                    </div>
                    <button
                      type="button"
                      suppressHydrationWarning
                      onClick={closeForm}
                      className="p-2 rounded-xl hover:bg-ivory-100 transition-colors shrink-0"
                      aria-label="Close"
                    >
                      <X size={18} className="text-ivory-500" />
                    </button>
                  </div>

                  {formError && (
                    <div className="shrink-0 mx-5 sm:mx-6 mt-4 px-3 py-2.5 rounded-xl bg-error-50 border border-error/20 flex items-start gap-2 text-error text-xs font-heading">
                      <AlertCircle size={14} className="shrink-0 mt-0.5" />
                      <span>{formError}</span>
                    </div>
                  )}

                  <form onSubmit={handleFormSubmit} className="flex flex-col min-h-0 flex-1 overflow-hidden">
                    <div className="flex-1 overflow-y-auto overscroll-contain px-5 sm:px-6 py-4 space-y-4 min-h-0">
                      {form.fields.map((field) => (
                        <div key={field.name} className="space-y-1.5">
                          <label className="text-xs font-heading font-semibold text-primary">
                            {field.label}
                            {field.required && <span className="text-error ml-0.5">*</span>}
                          </label>
                          {renderField(field)}
                        </div>
                      ))}
                    </div>

                    <div className="shrink-0 relative z-10 border-t border-ivory-200/40 bg-white/95 backdrop-blur-sm px-5 sm:px-6 py-4 flex gap-3">
                      <button type="button" suppressHydrationWarning onClick={closeForm} className="btn-ghost flex-1 text-sm py-3">
                        Cancel
                      </button>
                      <button
                        type="submit"
                        suppressHydrationWarning
                        disabled={isSubmitting}
                        className="btn-gold flex-1 text-sm py-3 disabled:opacity-60"
                      >
                        {isSubmitting ? 'Saving…' : form.submitLabel}
                      </button>
                    </div>
                  </form>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Confirm dialog */}
      <AnimatePresence>
        {confirm.open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-primary/40 backdrop-blur-sm z-[200]"
              onClick={closeConfirm}
            />
            <div className="fixed inset-0 z-[201] flex items-end sm:items-center justify-center p-0 sm:p-4 pointer-events-none">
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 16, scale: 0.98 }}
                className="pointer-events-auto w-full sm:max-w-sm sm:mx-4"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="glass-premium rounded-t-2xl sm:rounded-2xl shadow-glass-xl p-5 sm:p-6 max-h-[92vh] overflow-y-auto">
                  <h3 className="font-display font-bold text-primary text-lg">{confirm.title}</h3>
                  <p className="text-sm text-ivory-500 font-heading mt-2 leading-relaxed">{confirm.message}</p>
                  <div className="flex gap-3 mt-6">
                    <button type="button" onClick={closeConfirm} className="btn-ghost flex-1 text-sm py-3">
                      Cancel
                    </button>
                    <button type="button" onClick={handleConfirm} className="btn-gold flex-1 text-sm py-3">
                      {confirm.confirmLabel}
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </AppActionsContext.Provider>
  );
}
