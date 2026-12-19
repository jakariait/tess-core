"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  async function onSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      // TODO: create app/api/contact/route.js (or point this at Formspree, Resend, etc.)
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Request failed");
      e.currentTarget.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid flex-[1_1_480px] grid-cols-1 gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-1.5">
        <label htmlFor="name">Full name</label>
        <input id="name" name="name" type="text" required />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email">Business email</label>
        <input id="email" name="email" type="email" required />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="brand">Company or brand</label>
        <input id="brand" name="brand" type="text" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="marketplace">Main marketplace</label>
        <select id="marketplace" name="marketplace">
          <option>United States</option>
          <option>United Kingdom</option>
          <option>Canada</option>
          <option>Australia</option>
          <option>Other</option>
        </select>
      </div>
      <div className="flex flex-col gap-1.5 sm:col-span-2">
        <label htmlFor="message">What do you need help with?</label>
        <textarea id="message" name="message" rows={4} required />
      </div>
      <label className="flex items-start gap-2.5 font-normal sm:col-span-2">
        <input type="checkbox" name="consent" required className="mt-1" />I agree that Tess Core
        LLC can use these details to reply to me, as the{" "}
        <a href="/privacy" className="underline">Privacy Policy</a> explains.
      </label>
      <div className="flex items-center gap-4 sm:col-span-2">
        <button type="submit" disabled={status === "sending"} className="btn cursor-pointer border-0 disabled:opacity-60">
          {status === "sending" ? "Sending..." : "Send inquiry"}
        </button>
        {status === "sent" && <p className="text-sm text-brand">Thanks, we will reply by email.</p>}
        {status === "error" && (
          <p className="text-sm text-red-700">Something went wrong. Please email support@tesscore.com.</p>
        )}
      </div>
    </form>
  );
}
