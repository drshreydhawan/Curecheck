"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { useAppState } from "./app-state-provider";
import {
  adherenceTone,
  addDays,
  buildPatientPriority,
  createPatientFromOnboarding,
  currency,
  derivePhase,
  formatDisplayDate,
  photoTone,
} from "../lib/mock-data";

function PanelHeader({ eyebrow, title, body, action }) {
  return (
    <div className="panel-header">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {body ? <p className="section-copy">{body}</p> : null}
      </div>
      {action}
    </div>
  );
}

function TopNav({ active }) {
  return (
    <header className="top-nav">
      <Link href="/" className="brand-lockup">
        <span className="brand-dot" />
        <div>
          <strong>CureCheck Aligners</strong>
          <span className="brand-subtitle">Compliance that feels human</span>
        </div>
      </Link>
      <nav className="top-links">
        <Link className={active === "patient" ? "active" : ""} href="/patient">
          Patient
        </Link>
        <Link className={active === "doctor" ? "active" : ""} href="/doctor">
          Doctor
        </Link>
      </nav>
    </header>
  );
}

function ProgressRing({ value, label, sublabel, tone = "up" }) {
  return (
    <div className={`progress-ring ${tone}`} style={{ "--progress": `${value}%` }}>
      <div className="progress-ring-core">
        <strong>{value}%</strong>
        <span>{label}</span>
        {sublabel ? <small>{sublabel}</small> : null}
      </div>
    </div>
  );
}

function TimelineBars({ timeline }) {
  return (
    <div className="timeline-bars">
      {timeline.map((point) => (
        <div className="timeline-bar" key={point.id}>
          <div className="timeline-fill" style={{ height: `${(point.value / 22) * 100}%` }} />
          <strong>{point.value.toFixed(1)}</strong>
          <span>{point.day}</span>
        </div>
      ))}
    </div>
  );
}

function PatientHeroCard({ patient, selectedId, patients, onSelect, locked = false }) {
  return (
    <article className="patient-hero-card">
      <div className="patient-hero-copy">
        <p className="eyebrow">{locked ? "Patient access" : "Patient app"}</p>
        <h1 className="route-title">{patient.name}</h1>
        <p className="hero-text">
          A clear treatment companion for wear progress, tray changes, payments, and guided photo
          check-ins.
        </p>

        {locked ? (
          <div className="share-meta-row">
            <span className="share-badge">Secure patient view</span>
            <span className="share-badge">Case {patient.id}</span>
          </div>
        ) : (
          <div className="selector-strip">
            {patients.map((entry) => (
              <button
                className={`selector-chip ${entry.id === selectedId ? "active" : ""}`}
                key={entry.id}
                onClick={() => onSelect(entry.id)}
              >
                {entry.name.split(" ")[0]}
              </button>
            ))}
          </div>
        )}

        <div className="hero-badges">
          <span>{patient.phase}</span>
          <span>{patient.plan}</span>
          <span>{patient.city}</span>
        </div>
      </div>

      <div className="patient-hero-phone">
        <div className="phone-shell">
          <div className="phone-notch" />
          <div className="phone-card top">
            <span>Treatment momentum</span>
            <strong>{patient.streak} day consistency streak</strong>
            <p>{patient.highlight}</p>
          </div>
          <div className="phone-stats">
            <div>
              <span>Tray</span>
              <strong>{patient.currentTray}</strong>
            </div>
            <div>
              <span>Wear</span>
              <strong>{patient.wearTime}</strong>
            </div>
          </div>
          <div className="phone-dock">
            <span className="active">Today</span>
            <span>Check-in</span>
            <span>Wallet</span>
          </div>
        </div>
      </div>
    </article>
  );
}

function useSharedSelection(patients, preferredId) {
  const [selectedId, setSelectedId] = useState(preferredId || patients[0]?.id || "");

  useEffect(() => {
    if (!patients.length) return;
    if (
      preferredId &&
      patients.some((patient) => patient.id === preferredId) &&
      preferredId !== selectedId
    ) {
      setSelectedId(preferredId);
      return;
    }
    if (!selectedId || !patients.some((patient) => patient.id === selectedId)) {
      setSelectedId(patients[0].id);
    }
  }, [patients, preferredId, selectedId]);

  return [selectedId, setSelectedId];
}

export function PatientExperience({ patientId, locked = false }) {
  const { patients, updatePatient } = useAppState();
  const [selectedId, setSelectedId] = useSharedSelection(patients, patientId);
  const [toast, setToast] = useState("Patient activity now shares the same case data as the doctor view.");

  const patient = patients.find((entry) => entry.id === selectedId) ?? patients[0];

  if (!patient) {
    return null;
  }

  function markTrayChanged() {
    updatePatient(selectedId, (entry) => {
      const nextTrayNumber = Math.min(entry.currentTray + 1, entry.totalTrays || entry.currentTray + 1);
      const nextTrayDate = formatDisplayDate(addDays(new Date(), entry.trayChangeDays || 7));

      return {
        ...entry,
        currentTray: nextTrayNumber,
        streak: entry.streak + 1,
        adherence: Math.min(99, entry.adherence + 2),
        phase: derivePhase(nextTrayNumber, entry.totalTrays || nextTrayNumber),
        nextTray: nextTrayDate,
        highlight: `Tray ${nextTrayNumber} started successfully. Next review is now scheduled.`,
        nudges: [
          {
            id: `nudge-${Date.now()}`,
            time: "Now",
            title: "Tray change confirmed",
            body: `Tray ${nextTrayNumber} has been logged. Continue wear as advised and complete the next check-in on schedule.`,
          },
          ...entry.nudges,
        ].slice(0, 3),
      };
    });
    setToast("Tray change recorded. The updated schedule now appears in both patient and doctor views.");
  }

  function payBalance() {
    updatePatient(selectedId, (entry) => ({
      ...entry,
      balanceDue: 0,
      dueDate: "Settled",
      highlight: "Payment recorded and the balance is now clear.",
      ledger: entry.ledger.map((item) =>
        item.status === "Due" ? { ...item, status: "Paid" } : item,
      ),
    }));
    setToast("Balance cleared. Doctor summaries now show this patient as financially up to date.");
  }

  function uploadCheckIn() {
    updatePatient(selectedId, (entry) => ({
      ...entry,
      photos: [
        {
          id: `upload-${Date.now()}`,
          label: "Fresh weekly upload",
          status: "Review",
          note: "Awaiting doctor review with the current guided capture set.",
          color: "violet",
        },
        ...entry.photos,
      ].slice(0, 4),
      highlight: "New photo set uploaded and queued for doctor review.",
    }));
    setToast("Weekly check-in uploaded. The doctor review queue has been updated.");
  }

  return (
    <main className="app-shell patient-shell">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <div className="ambient-grid" />
      <TopNav active="patient" />

      <section className="workspace workspace-single patient-workspace">
        <div className="workspace-main">
          <PatientHeroCard
            patient={patient}
            selectedId={selectedId}
            patients={patients}
            onSelect={setSelectedId}
            locked={locked}
          />

          <section className="patient-overview-grid">
            <article className="glass-card emphasis-card">
              <div className="emphasis-head">
                <div>
                  <p className="eyebrow">Today</p>
                  <h2>What needs your attention</h2>
                </div>
                <ProgressRing
                  value={patient.adherence}
                  label="Compliance"
                  sublabel={`${patient.streak} day streak`}
                  tone={adherenceTone(patient.adherence)}
                />
              </div>

              <div className="status-pills">
                <span>Next tray {patient.nextTray}</span>
                <span>{patient.vibe}</span>
                <span>{patient.doctor}</span>
              </div>

              <div className="quick-action-grid">
                <button className="quick-action primary" onClick={markTrayChanged}>
                  <strong>Log tray change</strong>
                  <p>Confirm the new aligner and update the treatment schedule.</p>
                </button>
                <button className="quick-action aqua" onClick={uploadCheckIn}>
                  <strong>Upload photos</strong>
                  <p>Share this week&apos;s guided photo check-in for doctor review.</p>
                </button>
                <button className="quick-action soft" onClick={payBalance}>
                  <strong>Clear due</strong>
                  <p>{patient.balanceDue > 0 ? currency(patient.balanceDue) : "Already settled"}</p>
                </button>
              </div>
            </article>

            <article className="glass-card wear-card">
              <PanelHeader
                eyebrow="Wear trend"
                title={patient.wearTime}
                body="A simple habit-tracker view keeps weekly wear progress easy to understand."
              />
              <TimelineBars timeline={patient.timeline} />
            </article>
          </section>

          <section className="story-grid">
            <article className="glass-card wallet-card">
              <PanelHeader
                eyebrow="Payments"
                title="Clear balances and installments"
                body="Keep due amounts visible without turning the app into a billing portal."
              />
              <div className="ledger-list">
                {patient.ledger.map((entry) => (
                  <div className="ledger-row" key={entry.id}>
                    <div>
                      <strong>{entry.label}</strong>
                      <p>{entry.status}</p>
                    </div>
                    <span>{currency(entry.amount)}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="glass-card social-card">
              <PanelHeader
                eyebrow="Reminders"
                title="WhatsApp-ready message tone"
                body={patient.whatsappTone}
              />
              <div className="chat-stack">
                {patient.nudges.map((nudge) => (
                  <div className="chat-bubble" key={nudge.id}>
                    <span>{nudge.time}</span>
                    <strong>{nudge.title}</strong>
                    <p>{nudge.body}</p>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <article className="glass-card photo-review-card">
            <PanelHeader
              eyebrow="Weekly check-in"
              title="Photo submission flow"
              body="These uploads now feed the same review state used in the doctor dashboard."
            />
            <div className="photo-grid">
              {patient.photos.map((photo) => (
                <div className={`photo-card ${photo.color}`} key={photo.id}>
                  <div className={`status-dot ${photoTone(photo.status)}`} />
                  <strong>{photo.label}</strong>
                  <span>{photo.status}</span>
                  <p>{photo.note}</p>
                </div>
              ))}
            </div>
          </article>
        </div>

        <aside className="workspace-side patient-side-rail">
          {locked ? (
            <article className="glass-card side-kicker">
              <PanelHeader
                eyebrow="Shared access"
                title="This link only shows one patient context"
                body="This is the route shape we will use for role-based patient access once the backend is live."
              />
              <div className="share-link-card">
                <span>Patient link</span>
                <strong>{`/patient/${patient.id}`}</strong>
                <p>Next step is moving this from local demo state into real authenticated case access.</p>
              </div>
            </article>
          ) : null}

          <article className="glass-card side-kicker">
            <PanelHeader
              eyebrow="Product principle"
              title="One clear next step"
              body="The patient experience should feel calm, direct, and progress-led."
            />
            <ul className="bullet-list compact">
              <li>Lead with the single highest-value action for the day.</li>
              <li>Keep trust high with simple status language and clean visuals.</li>
              <li>Let reminders feel supportive, not juvenile or robotic.</li>
            </ul>
          </article>

          <article className="glass-card side-toast">
            <PanelHeader eyebrow="Live state" title="Case sync" body={toast} />
          </article>
        </aside>
      </section>
    </main>
  );
}

export function DoctorExperience() {
  const { doctorPatients, updatePatient } = useAppState();
  const [selectedId, setSelectedId] = useSharedSelection(doctorPatients);
  const [toast, setToast] = useState("Doctor priorities now reflect shared case activity across the app.");

  const patient = doctorPatients.find((entry) => entry.id === selectedId) ?? doctorPatients[0];
  const outstandingCount = doctorPatients.filter((entry) => entry.balanceDue > 0).length;
  const reviewCount = doctorPatients.reduce(
    (total, entry) =>
      total +
      entry.photos.filter((photo) => photo.status === "Review" || photo.status === "Missing")
        .length,
    0,
  );
  const priorities = useMemo(
    () => doctorPatients.slice(0, 3).map((entry) => ({ patient: entry, priority: buildPatientPriority(entry) })),
    [doctorPatients],
  );

  if (!patient) {
    return null;
  }

  function sendNudge() {
    updatePatient(selectedId, (entry) => ({
      ...entry,
      nudges: [
        {
          id: `manual-${Date.now()}`,
          time: "Now",
          title: "Manual reminder sent",
          body: `Doctor sent a patient-specific reminder with this tone: ${entry.whatsappTone}`,
        },
        ...entry.nudges,
      ].slice(0, 3),
      highlight: "Doctor reminder sent and the case has been re-prioritized.",
    }));
    setToast(`Reminder sent to ${patient.name}. Case history and priorities are now updated.`);
  }

  function markReviewed(photoId) {
    updatePatient(selectedId, (entry) => ({
      ...entry,
      photos: entry.photos.map((photo) =>
        photo.id === photoId ? { ...photo, status: "Approved", note: "Reviewed by doctor." } : photo,
      ),
      highlight: "One pending review item was cleared.",
    }));
    setToast(`One review item for ${patient.name} has been cleared from the queue.`);
  }

  return (
    <main className="app-shell doctor-shell">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <div className="ambient-grid" />
      <TopNav active="doctor" />

      <section className="workspace workspace-single doctor-workspace">
        <aside className="doctor-sidebar">
          <article className="glass-card doctor-sidebar-card">
            <p className="eyebrow">Doctor app</p>
            <h1 className="route-title">Today&apos;s caseload</h1>
            <p className="hero-text">
              Prioritized patients first, full review second.
            </p>

            <div className="sidebar-cta-row">
              <Link className="small-link-button" href="/doctor/onboarding">
                Add new patient
              </Link>
            </div>

            <div className="doctor-stat-grid">
              <div className="doctor-stat-block">
                <span>Patients</span>
                <strong>{doctorPatients.length}</strong>
              </div>
              <div className="doctor-stat-block">
                <span>Balances</span>
                <strong>{outstandingCount}</strong>
              </div>
              <div className="doctor-stat-block">
                <span>Reviews</span>
                <strong>{reviewCount}</strong>
              </div>
            </div>
          </article>

          <article className="glass-card priorities-card">
            <PanelHeader
              eyebrow="Today&apos;s priorities"
              title="What needs action first"
              body="Urgent first, then review, then stable cases."
            />
            <div className="priority-list">
              {priorities.map(({ patient: entry, priority }) => (
                <button
                  className={`priority-row ${entry.id === selectedId ? "selected" : ""}`}
                  key={entry.id}
                  onClick={() => setSelectedId(entry.id)}
                >
                  <div>
                    <strong>{entry.name}</strong>
                    <p>{priority.reason}</p>
                  </div>
                  <span className={`priority-chip ${priority.level}`}>{priority.label}</span>
                </button>
              ))}
            </div>
          </article>

          <article className="glass-card patient-roster-card">
            <PanelHeader
              eyebrow="Patient roster"
              title="All active cases"
              body="Sorted by current priority."
            />
            <div className="patient-list">
              {doctorPatients.map((entry) => (
                <button
                  className={`patient-row ${entry.id === selectedId ? "selected" : ""}`}
                  key={entry.id}
                  onClick={() => setSelectedId(entry.id)}
                >
                  <div>
                    <strong>{entry.name}</strong>
                    <p>
                      {entry.phase} • Tray {entry.currentTray}
                    </p>
                  </div>
                  <div className="patient-row-meta">
                    <span className={`mini-pill ${adherenceTone(entry.adherence)}`}>
                      {entry.adherence}%
                    </span>
                    <span className="balance-pill">
                      {entry.balanceDue > 0 ? currency(entry.balanceDue) : "Paid up"}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </article>
        </aside>

        <div className="workspace-main doctor-main">
          <article className="doctor-spotlight-card">
            <div className="doctor-spotlight-copy">
              <p className="eyebrow">Selected case</p>
              <h2>{patient.name}</h2>
              <p className="section-copy">
                {patient.plan} • {patient.city} • {patient.highlight}
              </p>
              <div className="status-pills">
                <span>{patient.wearTime}</span>
                <span>Next tray {patient.nextTray}</span>
                <span>{currency(patient.balanceDue)}</span>
              </div>
              <div className="share-link-card compact">
                <span>Patient route</span>
                <strong>{`/patient/${patient.id}`}</strong>
                <p>Use this pattern for shareable patient-specific access once auth is wired in.</p>
              </div>
            </div>

            <div className="doctor-spotlight-side">
              <ProgressRing
                value={patient.adherence}
                label="Compliance"
                sublabel={buildPatientPriority(patient).label}
                tone={adherenceTone(patient.adherence)}
              />
              <button className="action-button primary-action" onClick={sendNudge}>
                Send patient reminder
              </button>
            </div>
          </article>

          <section className="doctor-board-grid">
            <article className="glass-card">
              <PanelHeader
                eyebrow="Review ready"
                title="Photo submissions"
                body="Review items update the shared case state immediately."
              />
              <div className="review-list">
                {patient.photos.map((photo) => (
                  <div className="review-row" key={photo.id}>
                    <div className={`review-thumb ${photo.color}`} />
                    <div>
                      <strong>{photo.label}</strong>
                      <p>{photo.note}</p>
                    </div>
                    <div className="review-actions">
                      <span className={`review-status ${photoTone(photo.status)}`}>{photo.status}</span>
                      {photo.status !== "Approved" ? (
                        <button className="mini-action" onClick={() => markReviewed(photo.id)}>
                          Mark reviewed
                        </button>
                      ) : null}
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="glass-card">
              <PanelHeader
                eyebrow="Payment status"
                title="Installments and balance state"
                body="Financial follow-up without clutter."
              />
              <div className="ledger-list">
                {patient.ledger.map((entry) => (
                  <div className="ledger-row" key={entry.id}>
                    <div>
                      <strong>{entry.label}</strong>
                      <p>{entry.status}</p>
                    </div>
                    <span>{currency(entry.amount)}</span>
                  </div>
                ))}
              </div>
            </article>
          </section>

          <section className="doctor-board-grid">
            <article className="glass-card">
              <PanelHeader
                eyebrow="Message strategy"
                title="Recommended reminder tone"
                body={patient.recoveryPrompt}
              />
              <div className="chat-stack doctor-chat">
                {patient.nudges.map((nudge) => (
                  <div className="chat-bubble doctor-bubble" key={nudge.id}>
                    <span>{nudge.time}</span>
                    <strong>{nudge.title}</strong>
                    <p>{nudge.body}</p>
                  </div>
                ))}
              </div>
            </article>

            <article className="glass-card">
              <PanelHeader
                eyebrow="Live state"
                title="Doctor view sync"
                body={toast}
              />
              <ul className="bullet-list compact">
                <li>{reviewCount} pending review items remain across the caseload.</li>
                <li>{outstandingCount} patients still have an open financial follow-up.</li>
                <li>New patient setups now appear here immediately after onboarding.</li>
              </ul>
            </article>
          </section>
        </div>
      </section>
    </main>
  );
}

const onboardingSeed = {
  doctorName: "Dr. Shrey Dhawan",
  clinicName: "CureCheck Studio",
  patientName: "Riya Malhotra",
  patientAge: "22",
  city: "New Delhi",
  whatsapp: "+91 98765 43210",
  treatmentPlan: "Comprehensive clear aligner plan",
  currentTray: "1",
  totalTrays: "24",
  trayChangeDays: "7",
  treatmentStart: "2026-04-21",
  balanceTotal: "95000",
  amountPaid: "25000",
  installmentAmount: "7000",
  paymentCadence: "Monthly",
  reminderTone: "Warm + hype",
  reminderTime: "19:30",
  photoCadence: "Weekly",
  requiredAngles: "Front, left bite, right bite, upper occlusal, lower occlusal",
  notes: "Patient is motivated by visible progress. Guardian summary is not required.",
};

export function DoctorOnboardingExperience() {
  const { createPatient } = useAppState();
  const router = useRouter();
  const [form, setForm] = useState(onboardingSeed);
  const [toast, setToast] = useState("Saving this setup will now create a shared patient case for the app.");
  const balanceDue = Math.max(0, Number(form.balanceTotal || 0) - Number(form.amountPaid || 0));
  const onboardingSteps = [
    {
      id: "01",
      title: "Patient identity",
      description: "Who the patient is and how the clinic reaches them.",
    },
    {
      id: "02",
      title: "Treatment setup",
      description: "Tray logic, start date, and timing for treatment momentum.",
    },
    {
      id: "03",
      title: "Payments",
      description: "Case value, amount received, and installment structure.",
    },
    {
      id: "04",
      title: "Automation rules",
      description: "Reminders, photo cadence, and review expectations.",
    },
  ];

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function savePatient(mode) {
    const patient = createPatientFromOnboarding(form, mode);
    createPatient(patient);
    setToast(
      mode === "draft"
        ? "Draft saved. The case now appears in the doctor roster with draft status."
        : "Patient setup created. The case now appears in both doctor and patient experiences.",
    );
    router.push(mode === "draft" ? "/doctor" : `/patient/${patient.id}`);
  }

  return (
    <main className="app-shell onboarding-shell">
      <div className="ambient ambient-a" />
      <div className="ambient ambient-b" />
      <div className="ambient-grid" />
      <TopNav active="doctor" />

      <section className="workspace workspace-single onboarding-workspace">
        <div className="workspace-main onboarding-main">
          <article className="onboarding-hero">
            <div className="onboarding-hero-copy">
              <p className="eyebrow">Doctor onboarding</p>
              <h1 className="route-title">Create a new patient journey</h1>
              <p className="hero-text">
                Complete the intake once, and the product can generate the treatment cadence,
                payment structure, reminder tone, and review expectations from the same case record.
              </p>
              <div className="hero-badges">
                <span>8 minute intake</span>
                <span>Front desk friendly</span>
                <span>Shared case ready</span>
              </div>
            </div>

            <div className="onboarding-hero-aside">
              <div className="onboarding-kpi">
                <span>Patient preview</span>
                <strong>{form.patientName}</strong>
                <p>
                  Tray {form.currentTray} of {form.totalTrays} • {form.photoCadence} review cadence
                </p>
              </div>
              <div className="onboarding-kpi ghost">
                <span>Balance due</span>
                <strong>{currency(balanceDue)}</strong>
                <p>
                  {currency(Number(form.installmentAmount || 0))} {form.paymentCadence.toLowerCase()}
                </p>
              </div>
            </div>
          </article>

          <article className="glass-card onboarding-steps-card">
            <PanelHeader
              eyebrow="Flow map"
              title="How the clinic moves through setup"
              body="The onboarding should feel like a guided case creation flow rather than a static form."
            />
            <div className="steps-grid">
              {onboardingSteps.map((step, index) => (
                <div className={`step-card ${index === 0 ? "active" : ""}`} key={step.id}>
                  <span>{step.id}</span>
                  <strong>{step.title}</strong>
                  <p>{step.description}</p>
                </div>
              ))}
            </div>
          </article>

          <div className="onboarding-section-grid">
            <article className="glass-card form-card">
              <PanelHeader
                eyebrow="Section 1"
                title="Clinic + patient basics"
                body="Capture the core identity fields first so the case can be created reliably."
              />
              <div className="form-grid">
                <label className="field">
                  <span>Doctor name</span>
                  <small>Owner of the treatment plan</small>
                  <input name="doctorName" value={form.doctorName} onChange={updateField} />
                </label>
                <label className="field">
                  <span>Clinic name</span>
                  <small>Which clinic this case belongs to</small>
                  <input name="clinicName" value={form.clinicName} onChange={updateField} />
                </label>
                <label className="field">
                  <span>Patient name</span>
                  <small>Primary identity shown in both apps</small>
                  <input name="patientName" value={form.patientName} onChange={updateField} />
                </label>
                <label className="field">
                  <span>Patient age</span>
                  <small>Useful for communication style and consent needs</small>
                  <input name="patientAge" value={form.patientAge} onChange={updateField} />
                </label>
                <label className="field">
                  <span>City</span>
                  <small>Supports reminder timing and clinic context</small>
                  <input name="city" value={form.city} onChange={updateField} />
                </label>
                <label className="field">
                  <span>WhatsApp number</span>
                  <small>Main destination for reminders and follow-up</small>
                  <input name="whatsapp" value={form.whatsapp} onChange={updateField} />
                </label>
              </div>
            </article>

            <article className="glass-card form-card">
              <PanelHeader
                eyebrow="Section 2"
                title="Treatment configuration"
                body="These inputs define the tray schedule and downstream treatment timeline."
              />
              <div className="form-grid">
                <label className="field field-wide">
                  <span>Treatment plan</span>
                  <small>Short plan name visible in the doctor dashboard</small>
                  <input name="treatmentPlan" value={form.treatmentPlan} onChange={updateField} />
                </label>
                <label className="field">
                  <span>Current tray</span>
                  <small>Starting tray at the time of setup</small>
                  <input name="currentTray" value={form.currentTray} onChange={updateField} />
                </label>
                <label className="field">
                  <span>Total trays</span>
                  <small>Total trays in the current plan</small>
                  <input name="totalTrays" value={form.totalTrays} onChange={updateField} />
                </label>
                <label className="field">
                  <span>Tray change interval</span>
                  <small>Used for tray-switch prompts and schedule logic</small>
                  <select name="trayChangeDays" value={form.trayChangeDays} onChange={updateField}>
                    <option value="5">Every 5 days</option>
                    <option value="7">Every 7 days</option>
                    <option value="10">Every 10 days</option>
                    <option value="14">Every 14 days</option>
                  </select>
                </label>
                <label className="field">
                  <span>Treatment start</span>
                  <small>Anchor date for the case timeline</small>
                  <input
                    type="date"
                    name="treatmentStart"
                    value={form.treatmentStart}
                    onChange={updateField}
                  />
                </label>
              </div>
            </article>
          </div>

          <div className="onboarding-section-grid">
            <article className="glass-card form-card">
              <PanelHeader
                eyebrow="Section 3"
                title="Payment structure"
                body="This setup feeds balances, due cards, and billing follow-up visibility."
              />
              <div className="form-grid">
                <label className="field">
                  <span>Total case value</span>
                  <small>Full value of the treatment plan</small>
                  <input name="balanceTotal" value={form.balanceTotal} onChange={updateField} />
                </label>
                <label className="field">
                  <span>Amount paid</span>
                  <small>What has already been collected</small>
                  <input name="amountPaid" value={form.amountPaid} onChange={updateField} />
                </label>
                <label className="field">
                  <span>Installment amount</span>
                  <small>Amount expected each billing cycle</small>
                  <input name="installmentAmount" value={form.installmentAmount} onChange={updateField} />
                </label>
                <label className="field">
                  <span>Payment cadence</span>
                  <small>How often the patient is billed</small>
                  <select name="paymentCadence" value={form.paymentCadence} onChange={updateField}>
                    <option>Monthly</option>
                    <option>Bi-weekly</option>
                    <option>Milestone based</option>
                  </select>
                </label>
              </div>
            </article>

            <article className="glass-card form-card">
              <PanelHeader
                eyebrow="Section 4"
                title="Reminder + review setup"
                body="This is where the case becomes proactive rather than passive."
              />
              <div className="form-grid">
                <label className="field">
                  <span>Reminder tone</span>
                  <small>Default tone for WhatsApp reminders</small>
                  <select name="reminderTone" value={form.reminderTone} onChange={updateField}>
                    <option>Warm + hype</option>
                    <option>Warm + clinical</option>
                    <option>Direct + accountable</option>
                  </select>
                </label>
                <label className="field">
                  <span>Preferred reminder time</span>
                  <small>Clinic-preferred send window</small>
                  <input name="reminderTime" value={form.reminderTime} onChange={updateField} />
                </label>
                <label className="field">
                  <span>Photo cadence</span>
                  <small>How often the patient submits guided check-ins</small>
                  <select name="photoCadence" value={form.photoCadence} onChange={updateField}>
                    <option>Weekly</option>
                    <option>Every 10 days</option>
                    <option>On tray switch only</option>
                  </select>
                </label>
                <label className="field field-wide">
                  <span>Required photo angles</span>
                  <small>Visible in the patient upload guide</small>
                  <input name="requiredAngles" value={form.requiredAngles} onChange={updateField} />
                </label>
                <label className="field field-wide">
                  <span>Notes</span>
                  <small>Context that should shape follow-up and review behavior</small>
                  <textarea name="notes" value={form.notes} onChange={updateField} rows={4} />
                </label>
              </div>
            </article>
          </div>

          <article className="glass-card onboarding-footer-card">
            <div className="onboarding-footer-copy">
              <p className="eyebrow">Final review</p>
              <h2>Confirm setup before saving</h2>
              <p className="section-copy">
                This action now creates a shared patient case so the doctor roster and patient app
                immediately reflect the same setup.
              </p>
            </div>
            <div className="onboarding-footer-actions">
              <button className="ghost-pill" type="button" onClick={() => savePatient("draft")}>
                Save draft
              </button>
              <button className="primary-pill" type="button" onClick={() => savePatient("active")}>
                Create patient setup
              </button>
            </div>
          </article>
        </div>

        <aside className="workspace-side onboarding-side">
          <article className="glass-card onboarding-summary">
            <PanelHeader
              eyebrow="Live summary"
              title="Generated patient profile"
              body="This preview now matches the case record that will be created."
            />
            <div className="summary-stack">
              <div className="summary-card dark">
                <span>Patient</span>
                <strong>{form.patientName}</strong>
                <p>
                  {form.patientAge} years • {form.city}
                </p>
              </div>
              <div className="summary-card mint">
                <span>Treatment</span>
                <strong>
                  Tray {form.currentTray} of {form.totalTrays}
                </strong>
                <p>Switch every {form.trayChangeDays} days starting {form.treatmentStart}</p>
              </div>
              <div className="summary-card peach">
                <span>Balance due</span>
                <strong>{currency(balanceDue)}</strong>
                <p>
                  {currency(Number(form.installmentAmount || 0))} {form.paymentCadence.toLowerCase()}
                </p>
              </div>
              <div className="summary-card blue">
                <span>Automation</span>
                <strong>{form.photoCadence} check-ins</strong>
                <p>{form.reminderTone} reminders at {form.reminderTime}</p>
              </div>
            </div>
            <div className="summary-meta-card">
              <span>Required angles</span>
              <p>{form.requiredAngles}</p>
            </div>
            <div className="summary-meta-card">
              <span>Patient route preview</span>
              <p>{`/patient/pt-preview`}</p>
            </div>
          </article>

          <article className="glass-card onboarding-flow-card">
            <PanelHeader
              eyebrow="Live state"
              title="Onboarding sync"
              body={toast}
            />
            <ul className="bullet-list compact">
              <li>Save draft adds the case to the doctor roster immediately.</li>
              <li>Create patient setup makes the case visible in the patient route as well.</li>
              <li>Next step after this is a real backend and role-based access.</li>
            </ul>
            <div className="sidebar-cta-row">
              <Link className="small-link-button" href="/doctor">
                Back to doctor dashboard
              </Link>
            </div>
          </article>
        </aside>
      </section>
    </main>
  );
}
