"use client";

import { FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage(null);

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = (await response.json()) as { message: string };
      setMessage(data.message);

      if (response.ok) {
        event.currentTarget.reset();
      }
    } catch (err) {
      setMessage("Connection error. Please check your internet or try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-[var(--border)] bg-[var(--card)] p-6 shadow-sm">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">Name</label>
        <Input id="name" name="name" required placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
        <Input id="email" type="email" name="email" required placeholder="you@example.com" />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
        <Textarea id="message" name="message" required placeholder="Tell us if you want to book a table, host a tasting, or pre-order pastries." />
      </div>
      <Button type="submit" disabled={loading}>{loading ? "Sending..." : "Send message"}</Button>
      {message ? <p className="text-sm text-[var(--muted-foreground)]">{message}</p> : null}
    </form>
  );
}
