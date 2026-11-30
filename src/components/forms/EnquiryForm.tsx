"use client";

import { Loader2 } from "lucide-react";
import {
  validateDate,
  validateEmail,
  validateName,
  validatePhone,
  validateRequiredText,
} from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/Common";
import { SelectField, TextArea, TextField } from "./Field";
import { SuccessPanel } from "./SuccessPanel";
import { useDateBounds, useDemoForm } from "./useDemoForm";

const TYPES = {
  "private-dining": ["Family gathering", "Business dinner", "Private celebration", "Special occasion", "Other"],
  events: ["Birthday celebration", "Anniversary", "Family dinner", "Corporate gathering", "Private event", "Other"],
} as const;

const GROUP = [
  { value: "2-6", label: "2–6 guests" },
  { value: "7-12", label: "7–12 guests" },
  { value: "13-25", label: "13–25 guests" },
  { value: "26+", label: "26 or more guests" },
];

const initial = { name: "", phone: "", email: "", type: "", date: "", size: "", message: "" };
type Values = typeof initial;

function validate(v: Values) {
  return {
    name: validateName(v.name),
    phone: validatePhone(v.phone),
    email: validateEmail(v.email),
    type: v.type ? undefined : "Please select an enquiry type.",
    date: validateDate(v.date, { label: "Preferred date", maxDays: 365 }),
    size: v.size ? undefined : "Please select an approximate group size.",
    message: validateRequiredText(v.message, "Your plans", 10, 1000),
  };
}

export function EnquiryForm({ kind }: { kind: "private-dining" | "events" }) {
  const label = kind === "events" ? "event" : "private dining";
  const f = useDemoForm<Values>({
    initial,
    validate,
    successToast: { title: `Demo ${label} enquiry recorded`, message: "This is a demonstration — nothing was sent." },
  });
  const { values, errors, set, blur } = f;
  const bounds = useDateBounds(365);

  if (f.done) {
    return (
      <SuccessPanel
        title="Demo Enquiry Recorded"
        intro={`Thank you, ${values.name.trim().split(" ")[0]}. Your ${label} enquiry passed validation.`}
        summary={[
          { label: "Enquiry", value: values.type },
          { label: "Preferred date", value: new Date(`${values.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" }) },
          { label: "Group size", value: GROUP.find((g) => g.value === values.size)?.label ?? values.size },
        ]}
        notice="Demo enquiry: this form is for demonstration purposes only. Nothing has been sent, no date has been held and no availability has been confirmed."
        onReset={f.reset}
        resetLabel="Send Another Demo Enquiry"
      />
    );
  }

  return (
    <form onSubmit={f.handleSubmit} noValidate aria-label={`Demo ${label} enquiry form`} className="space-y-5">
      <DemoNotice>
        <strong>Demo form:</strong> enquiries are not sent or stored, and no availability is implied.
      </DemoNotice>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Full Name" name="name" required autoComplete="name" value={values.name} error={errors.name} onChange={(v) => set("name", v)} onBlur={() => blur("name")} placeholder="Your full name" />
        <TextField label="Phone Number" name="phone" type="tel" inputMode="tel" required autoComplete="tel" value={values.phone} error={errors.phone} onChange={(v) => set("phone", v)} onBlur={() => blur("phone")} placeholder="98765 43210" />
        <TextField label="Email Address" name="email" type="email" inputMode="email" required autoComplete="email" className="sm:col-span-2" value={values.email} error={errors.email} onChange={(v) => set("email", v)} onBlur={() => blur("email")} placeholder="name@example.com" />
        <SelectField label="Enquiry Type" name="type" required value={values.type} error={errors.type} onChange={(v) => set("type", v)} onBlur={() => blur("type")} placeholder="Select a type" options={TYPES[kind].map((t) => ({ value: t, label: t }))} />
        <TextField label="Preferred Date" name="date" type="date" required min={bounds.min} max={bounds.max} value={values.date} error={errors.date} onChange={(v) => set("date", v)} onBlur={() => blur("date")} />
        <SelectField label="Group Size" name="size" required className="sm:col-span-2" value={values.size} error={errors.size} onChange={(v) => set("size", v)} onBlur={() => blur("size")} placeholder="Select a group size" options={GROUP} />
        <TextArea label="Tell us about your plans" name="message" required rows={5} maxLength={1000} className="sm:col-span-2" value={values.message} error={errors.message} onChange={(v) => set("message", v)} onBlur={() => blur("message")} placeholder="Occasion, preferences, anything we should know…" />
      </div>
      <Button type="submit" size="lg" disabled={f.loading} className="w-full sm:w-auto">
        {f.loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Submitting demo…
          </>
        ) : (
          "Submit Demo Enquiry"
        )}
      </Button>
    </form>
  );
}
