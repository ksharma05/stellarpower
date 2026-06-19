"use client";

import { useState } from "react";
import {
  packages,
  serviceInterestOptions,
  brand,
} from "@/content/site-content";
import { track } from "@/lib/analytics";

type Status = "idle" | "submitting" | "success" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string>("");
  const [started, setStarted] = useState(false);

  const onFirstInteraction = () => {
    if (!started) {
      setStarted(true);
      track("form_start");
    }
  };

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setError("");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong. Please try again.");
      }
      setStatus("success");
      track("form_submit");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Unexpected error.");
    }
  }

  if (status === "success") {
    return (
      <div className="card border border-stellar-sun/40 bg-stellar-night/70 p-8 text-center backdrop-blur-md">
        <h3 className="font-display text-2xl font-bold text-white">Thank you.</h3>
        <p className="mt-2 text-white/75">
          Your request is in. A Stellar advisor will be in touch within one
          working day to design your system.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      onChange={onFirstInteraction}
      className="card border border-white/10 bg-stellar-night/70 p-6 backdrop-blur-md"
      noValidate
    >
      {/* honeypot */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="form-control">
          <span className="label-text mb-1 text-white/80">Name</span>
          <input
            name="name"
            required
            className="input input-bordered bg-stellar-night/60 text-white"
            placeholder="Jane Smith"
          />
        </label>
        <label className="form-control">
          <span className="label-text mb-1 text-white/80">Email</span>
          <input
            name="email"
            type="email"
            required
            className="input input-bordered bg-stellar-night/60 text-white"
            placeholder="jane@email.com"
          />
        </label>
        <label className="form-control">
          <span className="label-text mb-1 text-white/80">Phone</span>
          <input
            name="phone"
            className="input input-bordered bg-stellar-night/60 text-white"
            placeholder="07700 900000"
          />
        </label>
        <label className="form-control">
          <span className="label-text mb-1 text-white/80">Postcode</span>
          <input
            name="postcode"
            required
            className="input input-bordered bg-stellar-night/60 text-white"
            placeholder="SW1A 1AA"
          />
        </label>
        <label className="form-control">
          <span className="label-text mb-1 text-white/80">Interested in</span>
          <select
            name="serviceInterest"
            className="select select-bordered bg-stellar-night/60 text-white"
            defaultValue={serviceInterestOptions[0]}
          >
            {serviceInterestOptions.map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label className="form-control">
          <span className="label-text mb-1 text-white/80">Package</span>
          <select
            name="packageTier"
            className="select select-bordered bg-stellar-night/60 text-white"
            defaultValue=""
          >
            <option value="">No preference</option>
            {packages.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="form-control mt-4">
        <span className="label-text mb-1 text-white/80">Message</span>
        <textarea
          name="message"
          rows={3}
          className="textarea textarea-bordered bg-stellar-night/60 text-white"
          placeholder="Tell us about your roof, energy use, or goals."
        />
      </label>

      {status === "error" && (
        <p role="alert" className="mt-3 text-sm text-error">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn mt-5 border-none bg-stellar-sun text-stellar-night hover:bg-stellar-dawn"
      >
        {status === "submitting" ? "Sending..." : "Request free quote"}
      </button>

      <p className="mt-3 text-xs text-white/50">
        By submitting you agree to our{" "}
        <a href={brand.privacyUrl} className="link link-hover text-stellar-sun">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}
