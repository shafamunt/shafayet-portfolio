"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircle2, Loader2, Mail, Send } from "lucide-react";

import { FieldError, Input, Label } from "@/components/ui/field";
import { Button, buttonVariants } from "@/components/ui/button";
import { newsletterSchema, type NewsletterInput } from "@/lib/newsletter-schema";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type Status = "idle" | "sending" | "sent" | "error";

type NewsletterApiResponse = {
  ok?: boolean;
  demo?: boolean;
  provider?: string;
  error?: string;
};

export function NewsletterSignup({
  demoMode = true,
  className,
}: {
  /** True when no live provider is configured — success copy says preview. */
  demoMode?: boolean;
  className?: string;
}) {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [wasDemo, setWasDemo] = useState(demoMode);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    mode: "onBlur",
  });

  async function onSubmit(values: NewsletterInput) {
    setStatus("sending");
    setServerError(null);

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data: NewsletterApiResponse = await response.json().catch(() => ({}));

      if (response.ok && data.ok) {
        setWasDemo(Boolean(data.demo) || demoMode);
        reset();
        setStatus("sent");
        return;
      }

      setServerError(data.error ?? "Could not subscribe right now.");
      setStatus("error");
    } catch {
      setServerError("Network error — check your connection and try again.");
      setStatus("error");
    }
  }

  return (
    <div
      className={cn(
        "relative rounded-card border border-border bg-surface/40 px-5 py-6 md:px-7 md:py-7",
        className,
      )}
    >
      <AnimatePresence mode="wait">
        {status === "sent" ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
            role="status"
          >
            <CheckCircle2 className="mx-auto mb-3 size-6 text-accent" strokeWidth={1.5} />
            <p className="font-display text-xl text-foreground">
              {wasDemo ? "Preview signup recorded." : "You are on the list."}
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              {wasDemo
                ? `${site.newsletter.name} is still in demo mode — no email was stored. Wire BUTTONDOWN_API_KEY when you are ready to collect for real.`
                : `Expect infrequent notes on embedded work — not a daily drip.`}
            </p>
            <Button
              variant="ghost"
              size="sm"
              className="mt-5"
              onClick={() => setStatus("idle")}
            >
              Subscribe another address
            </Button>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between xl:gap-8"
          >
            <div className="min-w-0 xl:max-w-md">
              <p className="eyebrow mb-2 flex flex-wrap items-center gap-2">
                <Mail className="size-3.5 shrink-0" strokeWidth={1.75} />
                <span className="whitespace-nowrap">{site.newsletter.name}</span>
                {demoMode && (
                  <span className="rounded-md border border-border-strong px-1.5 py-0.5 font-mono text-[0.625rem] uppercase tracking-wider text-subtle">
                    Demo
                  </span>
                )}
              </p>
              <p className="font-display text-xl text-foreground md:text-2xl">
                {site.newsletter.headline}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {site.newsletter.blurb}
              </p>
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              className="w-full shrink-0 xl:max-w-md"
            >
              <Label htmlFor="newsletter-email" className="sr-only">
                Email
              </Label>
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                <div className="min-w-0 flex-1">
                  <Input
                    id="newsletter-email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@school.edu"
                    aria-invalid={Boolean(errors.email)}
                    {...register("email")}
                  />
                  <FieldError>{errors.email?.message}</FieldError>
                </div>
                <Button
                  type="submit"
                  size="md"
                  disabled={status === "sending"}
                  className="sm:mt-0"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 className="size-4 animate-spin" />
                      Joining
                    </>
                  ) : (
                    <>
                      Subscribe
                      <Send className="size-4" />
                    </>
                  )}
                </Button>
              </div>

              {/* Honeypot */}
              <div
                aria-hidden
                className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden"
              >
                <label htmlFor="newsletter-company">Company</label>
                <input
                  id="newsletter-company"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("company")}
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                {status === "error" && serverError && (
                  <p role="alert" className="text-sm text-red-500">
                    {serverError}
                  </p>
                )}
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "sm" }),
                    "h-auto px-0 text-muted hover:bg-transparent",
                  )}
                >
                  Reach out instead
                  <Send className="size-3.5" />
                </Link>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
