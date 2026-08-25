"use client";

import Script from "next/script";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

import { cities, type CitySlug } from "@/lib/cities";
import { trackFormStart, trackLeadSubmitted } from "@/lib/analytics/events";
import { CONTACT_FORM_RECAPTCHA_ACTION } from "@/lib/recaptcha";
import { publicServices } from "@/lib/services";
import { siteConfig } from "@/lib/site";

const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY?.trim() || "";

type ContactFormProps = {
  city?: CitySlug;
  ctaLocation?: string;
};

type FormState = {
  status: "idle" | "submitting" | "success" | "error";
  message?: string;
};

function readUtm() {
  if (typeof window === "undefined") {
    return {};
  }

  const params = new URLSearchParams(window.location.search);

  return {
    sourceUrl: window.location.href,
    utmSource: params.get("utm_source") || undefined,
    utmMedium: params.get("utm_medium") || undefined,
    utmCampaign: params.get("utm_campaign") || undefined,
  };
}

export function ContactForm({ city = "ottawa", ctaLocation = "contact-form" }: ContactFormProps) {
  const router = useRouter();
  const [state, setState] = useState<FormState>({ status: "idle" });
  const [started, setStarted] = useState(false);
  const serviceOptions = useMemo(() => publicServices.map((service) => service.title), []);

  function markStarted() {
    if (started) return;
    setStarted(true);
    trackFormStart("contact");
  }

  async function getRecaptchaToken() {
    if (!recaptchaSiteKey) {
      return "";
    }

    if (!window.grecaptcha) {
      throw new Error("Bot protection is still loading. Please try again in a moment.");
    }

    return await new Promise<string>((resolve, reject) => {
      window.grecaptcha?.ready(() => {
        window.grecaptcha
          ?.execute(recaptchaSiteKey, { action: CONTACT_FORM_RECAPTCHA_ACTION })
          .then(resolve)
          .catch(reject);
      });
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    setState({ status: "submitting" });

    try {
      const recaptchaToken = await getRecaptchaToken();
      const utm = readUtm();
      const payload = {
        city: String(data.get("city") || city),
        firstName: String(data.get("firstName") || ""),
        lastName: String(data.get("lastName") || ""),
        phone: String(data.get("phone") || ""),
        email: String(data.get("email") || ""),
        service: String(data.get("service") || ""),
        preferredDay: String(data.get("preferredDay") || ""),
        preferredTime: String(data.get("preferredTime") || ""),
        message: String(data.get("message") || ""),
        honey: String(data.get("honey") || ""),
        recaptchaToken,
        ctaLocation,
        ...utm,
      };

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string };

      if (!response.ok) {
        setState({
          status: "error",
          message: result.message ?? "We could not send your message. Please call the office.",
        });
        return;
      }

      trackLeadSubmitted("contact");
      router.push("/thank-you");
    } catch (error) {
      setState({
        status: "error",
        message:
          error instanceof Error
            ? error.message
            : "We could not send your message. Please call the office.",
      });
    }
  }

  return (
    <>
      {recaptchaSiteKey ? (
        <Script
          id="google-recaptcha-v3-contact"
          src={`https://www.google.com/recaptcha/api.js?render=${recaptchaSiteKey}`}
          strategy="afterInteractive"
        />
      ) : null}

      <form className="form-stack" onSubmit={handleSubmit} onFocus={markStarted}>
        <div className="form-grid two">
          <label>
            First name
            <input name="firstName" autoComplete="given-name" required minLength={2} />
          </label>
          <label>
            Last name
            <input name="lastName" autoComplete="family-name" required minLength={2} />
          </label>
        </div>
        <div className="form-grid two">
          <label>
            Phone
            <input name="phone" type="tel" autoComplete="tel" required minLength={10} />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
        </div>
        <div className="form-grid two">
          <label>
            Community
            <select name="city" defaultValue={city} required>
              {cities.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Service
            <select name="service" required defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              {serviceOptions.map((title) => (
                <option key={title} value={title}>
                  {title}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="form-grid two">
          <label>
            Preferred day
            <input name="preferredDay" />
          </label>
          <label>
            Preferred time
            <input name="preferredTime" />
          </label>
        </div>
        <label>
          What is happening?
          <textarea name="message" required minLength={10} placeholder="Describe the fireplace or chimney issue." />
        </label>
        <label className="honeypot" aria-hidden="true">
          Company
          <input name="honey" tabIndex={-1} autoComplete="off" />
        </label>
        {state.status === "error" ? <p className="form-status error">{state.message}</p> : null}
        <button className="btn-primary" type="submit" disabled={state.status === "submitting"}>
          {state.status === "submitting" ? "Sending…" : "Send message"}
        </button>
        <p className="image-caption">
          Or call {siteConfig.phoneDisplay}. Messages are reviewed during published hours.
        </p>
      </form>
    </>
  );
}
