"use client";

import { useEffect, useRef, useState } from "react";

type RegistrationFormProps = {
  /** A full, ready-to-embed registration form URL, or null when there is no live
   *  form. A JotForm form URL (https://form.jotform.com/<id>) is embedded with
   *  JotForm's own script so the frame sizes itself to the form. Any other
   *  host's embeddable URL falls back to a plain fixed-height iframe. */
  embedUrl: string | null;
  /** Signup deadline (ISO 8601); registration closes at this instant. */
  deadline: string | null;
};

// JotForm's standard embed is <script src="https://form.jotform.com/jsform/<id>">.
// That script builds the form iframe, inserts it right after its own script
// tag, and listens for the form's setHeight messages to resize it. Returns that
// script URL for a JotForm form URL, or null for anything else.
function jotformScriptUrl(embedUrl: string): string | null {
  try {
    const url = new URL(embedUrl);
    const match = /^\/(\d+)\/?$/.exec(url.pathname);
    if (url.hostname !== "form.jotform.com" || !match) return null;
    return `https://form.jotform.com/jsform/${match[1]}`;
  } catch {
    return null;
  }
}

type JotFormEmbedProps = { scriptUrl: string };

// Mounts JotForm's embed script inside this element. The script places its
// iframe next to its own tag, so it has to be appended here rather than through
// next/script, which appends to the end of the body. React renders no children
// into this element, so the nodes the script adds are left alone; they are
// removed on unmount so a return visit builds one fresh frame.
function JotFormEmbed({ scriptUrl }: JotFormEmbedProps) {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const script = document.createElement("script");
    script.src = scriptUrl;
    host.appendChild(script);
    return () => host.replaceChildren();
  }, [scriptUrl]);

  return <div ref={hostRef} />;
}

// Renders the embedded registration form. It is only placed on the page when
// this year is the current edition and the phase is pre (decided at build in
// <YearPage>), so the JotForm script loads on that page and nowhere else. It
// additionally hides itself once the signup deadline passes, checked in the
// browser at view time so a static export stays correct, and renders nothing
// when there is no embed URL.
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

  const scriptUrl = jotformScriptUrl(embedUrl);

  return (
    <section className="year-section">
      <h2 className="year-section-title">Register your team</h2>
      {scriptUrl ? (
        <JotFormEmbed scriptUrl={scriptUrl} />
      ) : (
        <iframe
          title="Team registration form"
          src={embedUrl}
          className="year-register-frame"
          loading="lazy"
        />
      )}
      <p className="year-prose">
        <a href={embedUrl} target="_blank" rel="noopener noreferrer">
          Open the registration form in a new tab
        </a>
      </p>
    </section>
  );
}
