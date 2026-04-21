import Link from "next/link";

const buildTracks = [
  {
    title: "Patient loop",
    body: "See wear progress, next tray, payment balance, and guided photo check-ins without calling the clinic.",
  },
  {
    title: "Doctor loop",
    body: "Review submissions, catch low-compliance patients early, and trigger nudges before treatment drifts.",
  },
  {
    title: "Automation layer",
    body: "Schedule WhatsApp motivation, payment reminders, and tray-switch prompts based on real patient state.",
  },
];

const productPrinciples = [
  "Gen Z friendly does not mean childish. It means fast, clear, visual, and rewarding.",
  "Patients should always know the next action in under 3 seconds.",
  "Doctors should open the dashboard and instantly see who needs attention today.",
  "Compliance data should connect payments, tray changes, and photo reviews in one flow.",
];

export default function HomePage() {
  return (
    <main className="app-shell">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <div className="ambient-grid" />

      <section className="hero hero-home">
        <div className="hero-copy">
          <p className="badge">CURECHECK ALIGNERS</p>
          <h1>
            A compliance app that feels like progress,
            <span> not paperwork.</span>
          </h1>
          <p className="hero-text">
            The product now has a proper starting point: a landing experience, a patient-side
            app, and a doctor-side app. This gives us the right foundation for auth, database,
            WhatsApp automation, and real photo uploads next.
          </p>

          <div className="hero-actions">
            <Link className="cta primary-link" href="/patient">
              Open patient demo
            </Link>
            <Link className="cta secondary-link" href="/doctor">
              Open doctor demo
            </Link>
          </div>

          <div className="hero-tags">
            <span>Payment balances</span>
            <span>Tray changes</span>
            <span>WhatsApp nudges</span>
            <span>Photo reviews</span>
          </div>
        </div>

        <div className="hero-stack">
          <article className="glass-card pulse-card">
            <p className="mini-label">What we are building</p>
            <strong>One system for motivation, monitoring, and momentum.</strong>
            <p>
              This app should reduce manual clinic follow-up while making patients feel guided,
              encouraged, and accountable.
            </p>
          </article>

          <article className="glass-card stack-list">
            {buildTracks.map((track) => (
              <div className="stack-row" key={track.title}>
                <strong>{track.title}</strong>
                <p>{track.body}</p>
              </div>
            ))}
          </article>
        </div>
      </section>

      <section className="strategy-grid">
        <article className="glass-card">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Build direction</p>
              <h2>What matters in the MVP</h2>
              <p className="section-copy">
                Before we wire real backend logic, we want the workflow to feel right for both
                sides of treatment.
              </p>
            </div>
          </div>
          <ul className="bullet-list">
            {productPrinciples.map((principle) => (
              <li key={principle}>{principle}</li>
            ))}
          </ul>
        </article>

        <article className="glass-card">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Next build</p>
              <h2>What comes right after the UI pass</h2>
              <p className="section-copy">
                The shape is now clear enough to start building the real product spine.
              </p>
            </div>
          </div>
          <div className="mvp-lanes">
            <div>
              <span className="lane-label">Phase 1</span>
              <p>Supabase schema for clinics, doctors, patients, payments, tray schedule, and submissions.</p>
            </div>
            <div>
              <span className="lane-label">Phase 2</span>
              <p>Auth and permissions so patients only see their own case and doctors only see their clinic.</p>
            </div>
            <div>
              <span className="lane-label">Phase 3</span>
              <p>WhatsApp automation, file uploads, review states, and timeline events.</p>
            </div>
          </div>
        </article>
      </section>

      <section className="route-grid">
        <Link href="/patient" className="glass-card route-card">
          <p className="eyebrow">Patient experience</p>
          <h2>Check today&apos;s wear, dues, tray change, and photo tasks</h2>
          <p className="section-copy">
            Built for quick action, reward loops, and low-friction weekly check-ins.
          </p>
          <span className="route-link">Enter patient app</span>
        </Link>

        <Link href="/doctor" className="glass-card route-card">
          <p className="eyebrow">Doctor experience</p>
          <h2>Review queues, identify risk, and send the right nudge fast</h2>
          <p className="section-copy">
            Built for triage, visibility, and reducing admin effort across active cases.
          </p>
          <span className="route-link">Enter doctor app</span>
        </Link>

        <Link href="/doctor/onboarding" className="glass-card route-card">
          <p className="eyebrow">Doctor onboarding</p>
          <h2>Create a patient case with treatment, payments, reminders, and review settings</h2>
          <p className="section-copy">
            Built for the intake flow that powers the rest of the product.
          </p>
          <span className="route-link">Open onboarding flow</span>
        </Link>
      </section>
    </main>
  );
}
