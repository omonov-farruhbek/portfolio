import { Mail, Send } from "lucide-react";
import type { ContactLink } from "@/content/types";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";

export function ContactIcon({ kind, className }: { kind: ContactLink["kind"]; className?: string }) {
  switch (kind) {
    case "email":
      return <Mail className={className} aria-hidden />;
    case "telegram":
      return <Send className={className} aria-hidden />;
    case "linkedin":
      return <LinkedinIcon className={className} aria-hidden />;
    case "github":
      return <GithubIcon className={className} aria-hidden />;
  }
}
