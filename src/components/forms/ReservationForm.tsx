"use client";

import { Loader2 } from "lucide-react";
import { DEMO_RESERVATION_NOTICE } from "@/lib/site";
import {
  todayISO,
  validateDate,
  validateEmail,
  validateName,
  validateOptionalText,
  validatePhone,
} from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/Common";
import { SelectField, TextArea, TextField } from "./Field";
import { SuccessPanel } from "./SuccessPanel";
import { useDateBounds, useDemoForm } from "./useDemoForm";

const TIME_SLOTS = (() => {
  const out: { value: string; label: string }[] = [];
  for (let m = 12 * 60; m <= 22 * 60 + 30; m += 30) {
    const h = Math.floor(m / 60);
    const min = m % 60;
    const suffix = h >= 12 ? "PM" : "AM";
    const h12 = h % 12 === 0 ? 12 : h % 12;
    const label = `${h12}:${min.toString().padStart(2, "0")} ${suffix}`;
    out.push({ value: `${h.toString().padStart(2, "0")}:${min.toString().padStart(2, "0")}`, label });
  }
  return out;
})();

const GUESTS = [
  ...Array.from({ length: 12 }, (_, i) => ({ value: String(i + 1), label: `${i + 1} ${i === 0 ? "guest" : "guests"}` })),
  { value: "13+", label: "13 or more (please call us)" },
];

const OCCASIONS = [
  "No special occasion",
  "Birthday",
  "Anniversary",
  "Date night",
  "Family gathering",
  "Business dinner",
  "Celebration",
  "Other",
].map((o) => ({ value: o, label: o }));

const initial = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: "",
  occasion: "No special occasion",
  requests: "",
};

type Values = typeof initial;

function validate(v: Values) {
  let timeError: string | undefined;
  if (!v.time) timeError = "Please choose a reservation time.";
  else if (v.date === todayISO()) {
    const now = new Date();
    const [h, m] = v.time.split(":").map(Number);
    if (h * 60 + m <= now.getHours() * 60 + now.getMinutes()) timeError = "That time has already passed today. Please choose a later time.";
  }
  return {
    name: validateName(v.name),
    phone: validatePhone(v.phone),
    email: validateEmail(v.email),
    date: validateDate(v.date, { label: "Reservation date" }),
    time: timeError,
    guests: v.guests ? undefined : "Please select the number of guests.",
    occasion: undefined,
    requests: validateOptionalText(v.requests, "Special requests", 500),
  };
}

function prettyDate(iso: string) {
  const d = new Date(`${iso}T00:00:00`);
  return d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

export function ReservationForm() {
  const f = useDemoForm<Values>({
    initial,
    validate,
    successToast: {
      title: "Demo request recorded",
      message: "This is a demonstration — no real table has been booked.",
    },
  });
  const { values, errors, set, blur } = f;
  const bounds = useDateBounds(120);

  if (f.done) {
    const timeLabel = TIME_SLOTS.find((t) => t.value === values.time)?.label ?? values.time;
    return (
      <SuccessPanel
        title="Thank you — Demo Request Received"
        intro={`Thank you, ${values.name.trim().split(" ")[0]}. Here is a summary of what you entered. This is a demonstration only.`}
        summary={[
          { label: "Name", value: values.name.trim() },
          { label: "Date", value: prettyDate(values.date) },
          { label: "Time", value: timeLabel },
          { label: "Guests", value: values.guests === "13+" ? "13 or more" : values.guests },
          { label: "Occasion", value: values.occasion },
        ]}
        notice={DEMO_RESERVATION_NOTICE}
        onReset={f.reset}
        resetLabel="Try Another Demo Request"
      />
    );
  }

  return (
    <form onSubmit={f.handleSubmit} noValidate aria-label="Demo reservation form" className="space-y-6">
      <DemoNotice>
        <strong>Demo Reservation:</strong> This form is for demonstration purposes only. No real table has been booked.
      </DemoNotice>

      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Full Name" name="name" required autoComplete="name" value={values.name} error={errors.name} onChange={(v) => set("name", v)} onBlur={() => blur("name")} placeholder="Your full name" />
        <TextField label="Phone Number" name="phone" type="tel" inputMode="tel" required autoComplete="tel" value={values.phone} error={errors.phone} onChange={(v) => set("phone", v)} onBlur={() => blur("phone")} placeholder="98765 43210" hint="10-digit Indian mobile number." />
        <TextField label="Email Address" name="email" type="email" inputMode="email" required autoComplete="email" className="sm:col-span-2" value={values.email} error={errors.email} onChange={(v) => set("email", v)} onBlur={() => blur("email")} placeholder="name@example.com" />
        <TextField label="Reservation Date" name="date" type="date" required min={bounds.min} max={bounds.max} value={values.date} error={errors.date} onChange={(v) => set("date", v)} onBlur={() => blur("date")} />
        <SelectField label="Reservation Time" name="time" required value={values.time} error={errors.time} onChange={(v) => set("time", v)} onBlur={() => blur("time")} placeholder="Select a time" options={TIME_SLOTS} hint="Illustrative time slots only." />
        <SelectField label="Number of Guests" name="guests" required value={values.guests} error={errors.guests} onChange={(v) => set("guests", v)} onBlur={() => blur("guests")} placeholder="Select guests" options={GUESTS} />
        <SelectField label="Occasion" name="occasion" value={values.occasion} onChange={(v) => set("occasion", v)} options={OCCASIONS} />
        <TextArea label="Special Requests" name="requests" className="sm:col-span-2" value={values.requests} error={errors.requests} onChange={(v) => set("requests", v)} onBlur={() => blur("requests")} maxLength={500} placeholder="Dietary notes, seating preferences, celebrations…" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg" disabled={f.loading} className="w-full sm:w-auto">
          {f.loading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting demo…
            </>
          ) : (
            "Submit Demo Reservation"
          )}
        </Button>
        <p className="text-sm text-brown/70">Nothing you enter is sent or stored.</p>
      </div>
    </form>
  );
}
