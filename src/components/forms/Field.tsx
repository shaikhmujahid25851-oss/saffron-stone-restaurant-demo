"use client";

import { useId, type ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type BaseProps = {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  required?: boolean;
  className?: string;
};

const inputClass =
  "w-full rounded-xl border bg-white px-4 text-base text-espresso placeholder:text-brown/45 transition-colors focus:border-saffron focus:outline-none focus:ring-2 focus:ring-saffron/40";

function Wrapper({
  id,
  label,
  required,
  error,
  hint,
  className,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <label htmlFor={id} className="mb-2 block text-[0.78rem] font-medium tracking-[0.12em] text-espresso uppercase">
        {label}
        {required ? (
          <span className="text-[#b3261e]" aria-hidden="true">
            {" "}
            *
          </span>
        ) : (
          <span className="ml-1 text-[0.7rem] tracking-wider text-brown/60 normal-case">(optional)</span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-sm text-brown/70">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 flex items-start gap-1.5 text-sm font-medium text-[#b3261e]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

function describedBy(id: string, error?: string, hint?: string) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}

export function TextField({
  label,
  name,
  error,
  hint,
  required,
  className,
  type = "text",
  value,
  onChange,
  onBlur,
  placeholder,
  autoComplete,
  inputMode,
  min,
  max,
}: BaseProps & {
  type?: string;
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "text" | "tel" | "email" | "numeric";
  min?: string;
  max?: string;
}) {
  const uid = useId();
  const id = `${uid}-${name}`;
  return (
    <Wrapper id={id} label={label} required={required} error={error} hint={hint} className={className}>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        min={min}
        max={max}
        placeholder={placeholder}
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, hint)}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={cn(inputClass, "h-12", error ? "border-[#b3261e]" : "border-espresso/20")}
      />
    </Wrapper>
  );
}

export function SelectField({
  label,
  name,
  error,
  hint,
  required,
  className,
  value,
  onChange,
  onBlur,
  options,
  placeholder,
}: BaseProps & {
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  options: { value: string; label: string }[];
  placeholder?: string;
}) {
  const uid = useId();
  const id = `${uid}-${name}`;
  return (
    <Wrapper id={id} label={label} required={required} error={error} hint={hint} className={className}>
      <select
        id={id}
        name={name}
        value={value}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, hint)}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={cn(inputClass, "h-12 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%2338251C%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:16px] bg-[right_1rem_center] bg-no-repeat pr-10", error ? "border-[#b3261e]" : "border-espresso/20")}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Wrapper>
  );
}

export function TextArea({
  label,
  name,
  error,
  hint,
  required,
  className,
  value,
  onChange,
  onBlur,
  placeholder,
  rows = 4,
  maxLength,
}: BaseProps & {
  value: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  rows?: number;
  maxLength?: number;
}) {
  const uid = useId();
  const id = `${uid}-${name}`;
  return (
    <Wrapper id={id} label={label} required={required} error={error} hint={hint} className={className}>
      <textarea
        id={id}
        name={name}
        rows={rows}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy(id, error, hint)}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={cn(inputClass, "resize-y py-3 leading-relaxed", error ? "border-[#b3261e]" : "border-espresso/20")}
      />
      {maxLength && (
        <p className="mt-1 text-right text-xs text-brown/60" aria-hidden="true">
          {value.length}/{maxLength}
        </p>
      )}
    </Wrapper>
  );
}
