"use client";

import { useEffect, useState } from "react";

type RegistrationFormProps = {
  /** A full, ready-to-embed registration form URL, or null when there is no live
   *  form. Provider-agnostic on purpose: any host's embeddable form URL works,
   *  and the component does not assume JotForm, Wufoo, or anything else. Which
   *  provider is a 2027 decision, made when the real form exists. */
  embedUrl: string | null;
  /** Signup deadline (ISO 8601); registration closes at this instant. */
  deadline: string | null;
};

// Renders the embedded registration form. It is only placed on the page when
// this year is the current edition and the phase is pre (decided at build in
// <YearPage>). It additionally hides itself once the signup deadline passes,
// checked in the browser at view time so a static export stays correct, and
// renders nothing when there is no embed URL. Every year is currently null, so
// it renders nowhere; the gating is here for the next open edition.
export function RegistrationForm({
  embedUrl,
  deadline,
}: RegistrationFormProps) {
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    if (!deadline) return;
    const closes = new Date(deadline).getTime();
    setIsOpen(!Number.isFinite(closes) || closes > Date.now());
  }, [deadline]);

  if (!embedUrl || !isOpen) return null;

  return (
    <section className="year-section">
      <h2 className="year-section-title">Register your team</h2>
      <iframe
        title="Team registration form"
        src={embedUrl}
        className="year-register-frame"
        loading="lazy"
      />
      <p className="year-prose">
        <a href={embedUrl} target="_blank" rel="noopener noreferrer">
          Open the registration form in a new tab
        </a>
      </p>
    </section>
  );
}
