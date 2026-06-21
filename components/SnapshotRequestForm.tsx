"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { intakeFormOptions } from "@/lib/brand-content";

export function SnapshotRequestForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <form className="lead-form border-line" onSubmit={handleSubmit} aria-label="Free Amazon Channel Snapshot request">
      {submitted ? (
        <div className="rounded-lg border border-growth/25 bg-growth/10 p-5 text-ink">
          <CheckCircle2 size={28} className="text-growth" aria-hidden="true" />
          <h3 className="mt-4 text-2xl font-bold">
            Thanks &mdash; we&apos;ll review public Amazon marketplace data and follow up within 2 business days.
          </h3>
        </div>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <label>
              <span>Brand name</span>
              <input name="brandName" autoComplete="organization" required />
            </label>
            <label>
              <span>Website</span>
              <input name="website" type="url" placeholder="https://" />
            </label>
            <label>
              <span>Contact name</span>
              <input name="contactName" autoComplete="name" required />
            </label>
            <label>
              <span>Work email</span>
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              <span>Are you the brand, distributor, or other?</span>
              <select name="relationship" defaultValue="" required>
                <option value="" disabled>
                  Select one
                </option>
                {intakeFormOptions.relationship.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Do you currently sell on Amazon?</span>
              <select name="amazonStatus" defaultValue="" required>
                <option value="" disabled>
                  Select one
                </option>
                {intakeFormOptions.amazonStatus.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Do you allow authorized Amazon resellers?</span>
              <select name="authorizedResellers" defaultValue="" required>
                <option value="" disabled>
                  Select one
                </option>
                {intakeFormOptions.authorizedResellers.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label>
              <span>Main Amazon channel concern</span>
              <select name="concern" defaultValue="" required>
                <option value="" disabled>
                  Select one
                </option>
                {intakeFormOptions.concern.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
          </div>

          <label className="mt-4 block">
            <span>Optional ASINs or Amazon storefront URL</span>
            <input name="amazonReference" />
          </label>
          <label className="mt-4 block">
            <span>Message</span>
            <textarea name="message" rows={5} />
          </label>

          <p className="mt-5 rounded-md border border-growth/25 bg-growth/10 p-4 text-sm font-bold leading-6 text-ink">
            No Seller Central login required. We use public Amazon marketplace data and follow up within 2 business days.
          </p>

          <button className="btn-primary mt-5 w-full" type="submit">
            <Send size={18} aria-hidden="true" />
            Request Free Snapshot
          </button>
        </>
      )}
    </form>
  );
}
