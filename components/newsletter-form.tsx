"use client";

import * as React from "react";
import { Mail, CheckCircle2 } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function NewsletterForm() {
  const [status, setStatus] = React.useState<"idle" | "success" | "error">("idle");
  const [email, setEmail] = React.useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!isValid) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  }

  if (status === "success") {
    return (
      <p className="flex items-center gap-2 rounded-md bg-secondary-800 px-4 py-3 text-sm font-medium text-primary-300">
        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        Thanks for subscribing! Check your inbox to confirm.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-2 sm:flex-row sm:items-start">
      <div className="flex-1">
        <Label htmlFor="newsletter-email" className="sr-only">
          Email address
        </Label>
        <div className="relative">
          <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary-400" aria-hidden="true" />
          <Input
            id="newsletter-email"
            type="email"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={status === "error"}
            aria-describedby={status === "error" ? "newsletter-error" : undefined}
            className="border-secondary-700 bg-secondary-800 pl-9 text-white placeholder:text-secondary-400 focus-visible:ring-primary"
          />
        </div>
        {status === "error" && (
          <p id="newsletter-error" className="mt-1.5 text-sm text-primary-400">
            Please enter a valid email address.
          </p>
        )}
      </div>
      <Button type="submit" className="shrink-0">
        Subscribe
      </Button>
    </form>
  );
}
