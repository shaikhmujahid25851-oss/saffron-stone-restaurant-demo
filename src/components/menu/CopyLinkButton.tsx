"use client";

import { Link2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/components/ui/Toast";

export function CopyLinkButton({ name }: { name: string }) {
  const { toast } = useToast();
  return (
    <Button
      variant="outline"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(window.location.href);
          toast({ kind: "success", title: "Link copied", message: `The link to ${name} is on your clipboard.` });
        } catch {
          toast({ kind: "error", title: "Couldn't copy the link", message: "Please copy the address from your browser bar." });
        }
      }}
    >
      <Link2 className="h-4 w-4" aria-hidden="true" />
      Copy Link
    </Button>
  );
}
