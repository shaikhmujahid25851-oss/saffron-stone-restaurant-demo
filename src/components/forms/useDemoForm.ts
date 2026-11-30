"use client";

import { useCallback, useEffect, useState } from "react";
import { addDaysISO, hasErrors, todayISO } from "@/lib/validation";
import { useToast } from "@/components/ui/Toast";

/**
 * Small form helper for the demo forms.
 * - Validates on submit and on blur (once a field has been touched)
 * - Focuses the first invalid field
 * - Simulates a short loading state. NOTHING is sent or stored anywhere.
 */
export function useDemoForm<T extends Record<string, string>>({
  initial,
  validate,
  successToast,
}: {
  initial: T;
  validate: (values: T) => Partial<Record<keyof T, string | undefined>>;
  successToast: { title: string; message: string };
}) {
  const { toast } = useToast();
  const [values, setValues] = useState<T>(initial);
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const allErrors = validate(values);
  const errors: Partial<Record<keyof T, string | undefined>> = {};
  (Object.keys(allErrors) as (keyof T)[]).forEach((k) => {
    if (submitted || touched[k]) errors[k] = allErrors[k];
  });

  const set = useCallback(<K extends keyof T>(key: K, value: string) => {
    setValues((v) => ({ ...v, [key]: value }));
  }, []);

  const blur = useCallback((key: keyof T) => {
    setTouched((t) => ({ ...t, [key]: true }));
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (loading) return;
    setSubmitted(true);
    const errs = validate(values);
    if (hasErrors(errs as Record<string, string | undefined>)) {
      toast({ kind: "error", title: "Please check the form", message: "Some fields need your attention." });
      requestAnimationFrame(() => {
        const el = form.querySelector<HTMLElement>('[aria-invalid="true"]');
        el?.focus();
      });
      return;
    }
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      setDone(true);
      toast({ kind: "success", ...successToast });
    }, 1100);
  };

  const reset = () => {
    setValues(initial);
    setTouched({});
    setSubmitted(false);
    setDone(false);
  };

  return { values, errors, set, blur, handleSubmit, loading, done, reset };
}

/** Date bounds are computed on the client so prerendered pages never ship a stale `min` date. */
export function useDateBounds(maxDays: number) {
  const [bounds, setBounds] = useState<{ min?: string; max?: string }>({});
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setBounds({ min: todayISO(), max: addDaysISO(maxDays) });
  }, [maxDays]);
  return bounds;
}
