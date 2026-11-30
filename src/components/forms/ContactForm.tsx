"use client";

import { Loader2 } from "lucide-react";
import { validateEmail, validateName, validatePhone, validateRequiredText } from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/Common";
import { SelectField, TextArea, TextField } from "./Field";
import { SuccessPanel } from "./SuccessPanel";
import { useDemoForm } from "./useDemoForm";

const SUBJECTS = ["General enquiry", "Menu question", "Reservation question", "Private dining", "Feedback", "Other"].map((s) => ({ value: s, label: s }));

const initial = { name: "", phone: "", email: "", subject: "General enquiry", message: "" };
type Values = typeof initial;

function validate(v: Values) {
  return {
    name: validateName(v.name),
    phone: validatePhone(v.phone),
    email: validateEmail(v.email),
    subject: undefined,
    message: validateRequiredText(v.message, "Message", 10, 1000),
  };
}

export function ContactForm() {
  const f = useDemoForm<Values>({
    initial,
    validate,
    successToast: { title: "Demo message recorded", message: "This is a demonstration — your message was not sent." },
  });
  const { values, errors, set, blur } = f;

  if (f.done) {
    return (
      <SuccessPanel
        title="Demo Message Recorded"
        intro={`Thank you, ${values.name.trim().split(" ")[0]}. Your message was validated successfully.`}
        notice="Demo contact form: this form is for demonstration purposes only. Your message has not been sent to anyone and nothing has been stored."
        onReset={f.reset}
        resetLabel="Write Another Message"
      />
    );
  }

  return (
    <form onSubmit={f.handleSubmit} noValidate aria-label="Demo contact form" className="space-y-5">
      <DemoNotice>
        <strong>Demo form:</strong> messages are not sent or stored. To reach us, tap the phone number.
      </DemoNotice>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Full Name" name="name" required autoComplete="name" value={values.name} error={errors.name} onChange={(v) => set("name", v)} onBlur={() => blur("name")} placeholder="Your full name" />
        <TextField label="Phone Number" name="phone" type="tel" inputMode="tel" required autoComplete="tel" value={values.phone} error={errors.phone} onChange={(v) => set("phone", v)} onBlur={() => blur("phone")} placeholder="98765 43210" />
        <TextField label="Email Address" name="email" type="email" inputMode="email" required autoComplete="email" value={values.email} error={errors.email} onChange={(v) => set("email", v)} onBlur={() => blur("email")} placeholder="name@example.com" />
        <SelectField label="Subject" name="subject" value={values.subject} onChange={(v) => set("subject", v)} options={SUBJECTS} />
        <TextArea label="Message" name="message" required rows={5} maxLength={1000} className="sm:col-span-2" value={values.message} error={errors.message} onChange={(v) => set("message", v)} onBlur={() => blur("message")} placeholder="How can we help?" />
      </div>
      <Button type="submit" size="lg" disabled={f.loading} className="w-full sm:w-auto">
        {f.loading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            Sending demo…
          </>
        ) : (
          "Send Demo Message"
        )}
      </Button>
    </form>
  );
}
