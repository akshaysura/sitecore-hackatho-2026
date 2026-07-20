type Step = {
  num: string;
  title: string;
  body: string;
};

const STEPS: Step[] = [
  {
    num: "01",
    title: "Form your team",
    body: "Grab up to two other Sitecore developers. Three per team, max. Flying solo? Tell us and we'll help you pair up.",
  },
  {
    num: "02",
    title: "Get the theme",
    body: "Shortly before the 24-hour clock starts, everyone receives that year's theme. Same window, every time zone.",
  },
  {
    num: "03",
    title: "Build and push",
    body: "You've got 24 hours. Push your source to the Sitecore Hackathon GitHub org so the whole community can build on it.",
  },
];

export function HowItWorks() {
  return (
    <section className="home-how">
      <div className="home-section-inner">
        <p className="home-eyebrow">How it works</p>
        <h2 className="home-h2">Three moves to owning it.</h2>
        <div className="home-steps-grid">
          {STEPS.map((step) => (
            <article key={step.num} className="home-step">
              <div className="home-step-num" aria-hidden="true">
                {step.num}
              </div>
              <h3 className="home-step-title">{step.title}</h3>
              <p className="home-step-body">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
