import { Sparkles } from "lucide-react";
import { PhoneLink } from "@/components/ui/Common";

export function AnnouncementBar() {
  return (
    <div className="bg-espresso text-cream">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-0.5 px-4 py-2 text-center text-[0.72rem] tracking-[0.14em] uppercase sm:justify-between sm:px-8 sm:text-xs">
        <p className="flex items-center gap-2">
          <Sparkles className="h-3.5 w-3.5 text-saffron" aria-hidden="true" />
          Experience the Art of Fine Dining
        </p>
        <PhoneLink className="text-saffron tracking-[0.1em]" ariaPrefix="Call us on" />
      </div>
    </div>
  );
}
