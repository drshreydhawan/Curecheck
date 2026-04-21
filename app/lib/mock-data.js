export const initialPatients = [
  {
    id: "pt-001",
    name: "Anaya Kapoor",
    age: 19,
    plan: "Clear aligner refinement",
    phase: "Week 9 of 24",
    adherence: 92,
    streak: 16,
    currentTray: 9,
    totalTrays: 24,
    trayChangeDays: 7,
    lastAlignerIssued: 12,
    nextTray: "Apr 24",
    nextTrayDate: "2026-04-24T00:00:00.000Z",
    skippedDays: 0,
    scheduleDelayDays: 0,
    wearTime: "21.8 hrs/day",
    balanceDue: 6800,
    dueDate: "Apr 28",
    doctor: "Dr. Dhawan",
    city: "Delhi",
    vibe: "On track",
    highlight: "Night wear stayed consistent all week.",
    whatsappTone: "Warm encouragement with a tray-switch reminder.",
    recoveryPrompt: "Lead with reassurance and confirm the next tray is ready to start.",
    photos: [
      {
        id: "a1",
        label: "Front smile",
        status: "Approved",
        note: "Tracking well, good seating.",
        color: "peach",
      },
      {
        id: "a2",
        label: "Left bite",
        status: "Review",
        note: "Slight gap on canine, monitor next upload.",
        color: "blue",
      },
      {
        id: "a3",
        label: "Right bite",
        status: "Approved",
        note: "Looks clean.",
        color: "mint",
      },
    ],
    ledger: [
      { id: "l1", label: "Initial scan + setup", amount: 18000, status: "Paid" },
      { id: "l2", label: "Tray batch 2", amount: 9200, status: "Paid" },
      { id: "l3", label: "Refinement balance", amount: 6800, status: "Due" },
    ],
    nudges: [
      {
        id: "n1",
        time: "9:00 AM",
        title: "Consistency check-in",
        body: "You have stayed very consistent this week. Keep wearing the aligners as planned.",
      },
      {
        id: "n2",
        time: "7:30 PM",
        title: "Tray change reminder",
        body: "Your next tray is due soon. Please upload photos before switching so the doctor can review.",
      },
    ],
    timeline: [
      { id: "t1", day: "Mon", value: 22.1 },
      { id: "t2", day: "Tue", value: 21.6 },
      { id: "t3", day: "Wed", value: 22.0 },
      { id: "t4", day: "Thu", value: 20.8 },
      { id: "t5", day: "Fri", value: 21.9 },
    ],
    status: "active",
    createdAt: "2026-04-01T09:00:00.000Z",
    motivationCadence: "Twice weekly",
    treatmentPlanImage:
      "https://images.unsplash.com/photo-1588776814546-ec7e8d9f9c44?auto=format&fit=crop&w=1200&q=80",
    milestones: [
      { id: "m1", tray: 6, title: "Clinical review", reason: "IPR and attachment check", status: "upcoming" },
      { id: "m2", tray: 12, title: "Recall visit", reason: "Review fit before next batch", status: "upcoming" },
    ],
  },
  {
    id: "pt-002",
    name: "Kabir Mehta",
    age: 24,
    plan: "12-step lite plan",
    phase: "Week 4 of 12",
    adherence: 74,
    streak: 5,
    currentTray: 4,
    totalTrays: 12,
    trayChangeDays: 7,
    lastAlignerIssued: 6,
    nextTray: "Apr 23",
    nextTrayDate: "2026-04-23T00:00:00.000Z",
    skippedDays: 1,
    scheduleDelayDays: 1,
    wearTime: "18.9 hrs/day",
    balanceDue: 2400,
    dueDate: "May 2",
    doctor: "Dr. Dhawan",
    city: "Gurugram",
    vibe: "Needs support",
    highlight: "Two missed logs and one photo angle is still pending.",
    whatsappTone: "Warm check-in with a payment reminder.",
    recoveryPrompt: "Keep the tone calm and specific. Focus on progress, not blame.",
    photos: [
      {
        id: "k1",
        label: "Front smile",
        status: "Review",
        note: "Attachments visible, ask for better lighting.",
        color: "blue",
      },
      {
        id: "k2",
        label: "Upper occlusal",
        status: "Missing",
        note: "Patient skipped this angle.",
        color: "rose",
      },
      {
        id: "k3",
        label: "Lower occlusal",
        status: "Approved",
        note: "Usable submission.",
        color: "sun",
      },
    ],
    ledger: [
      { id: "l1", label: "Booking amount", amount: 12000, status: "Paid" },
      { id: "l2", label: "Monthly installment", amount: 2400, status: "Due" },
      { id: "l3", label: "Retainers", amount: 4000, status: "Upcoming" },
    ],
    nudges: [
      {
        id: "n1",
        time: "10:15 AM",
        title: "Wear-time reminder",
        body: "Aim for your planned wear time today so the next tray can start on schedule.",
      },
      {
        id: "n2",
        time: "6:45 PM",
        title: "Payment reminder",
        body: "A reminder that your next installment is pending. Clearing it will keep the plan on track.",
      },
    ],
    timeline: [
      { id: "t1", day: "Mon", value: 18.4 },
      { id: "t2", day: "Tue", value: 17.9 },
      { id: "t3", day: "Wed", value: 19.0 },
      { id: "t4", day: "Thu", value: 18.7 },
      { id: "t5", day: "Fri", value: 20.1 },
    ],
    status: "active",
    createdAt: "2026-04-06T09:00:00.000Z",
    motivationCadence: "Three times weekly",
    treatmentPlanImage:
      "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?auto=format&fit=crop&w=1200&q=80",
    milestones: [
      { id: "m1", tray: 5, title: "Review before tray 6", reason: "IPR and fit check", status: "upcoming" },
      { id: "m2", tray: 6, title: "Collection visit", reason: "Pick up next aligner batch", status: "upcoming" },
    ],
  },
  {
    id: "pt-003",
    name: "Sara Khan",
    age: 17,
    plan: "Teen compliance plan",
    phase: "Week 14 of 20",
    adherence: 88,
    streak: 11,
    currentTray: 14,
    totalTrays: 20,
    trayChangeDays: 7,
    lastAlignerIssued: 16,
    nextTray: "Apr 26",
    nextTrayDate: "2026-04-26T00:00:00.000Z",
    skippedDays: 0,
    scheduleDelayDays: 0,
    wearTime: "20.7 hrs/day",
    balanceDue: 0,
    dueDate: "Settled",
    doctor: "Dr. Dhawan",
    city: "Noida",
    vibe: "Reliable",
    highlight: "Photos arrive on time and treatment is progressing smoothly.",
    whatsappTone: "Positive reinforcement only.",
    recoveryPrompt: "Lead with encouragement and confirm chewie use before the next tray.",
    photos: [
      {
        id: "s1",
        label: "Front smile",
        status: "Approved",
        note: "Great visibility.",
        color: "mint",
      },
      {
        id: "s2",
        label: "Left bite",
        status: "Approved",
        note: "Good seating.",
        color: "peach",
      },
      {
        id: "s3",
        label: "Chewies check",
        status: "Review",
        note: "Ask about chewie use before next tray.",
        color: "blue",
      },
    ],
    ledger: [
      { id: "l1", label: "Treatment plan", amount: 22000, status: "Paid" },
      { id: "l2", label: "Mid-course review", amount: 3500, status: "Paid" },
      { id: "l3", label: "Retainers", amount: 4500, status: "Upcoming" },
    ],
    nudges: [
      {
        id: "n1",
        time: "8:30 AM",
        title: "Progress update",
        body: "Your aligner wear has been very steady. Keep going and the next tray should fit smoothly.",
      },
    ],
    timeline: [
      { id: "t1", day: "Mon", value: 20.2 },
      { id: "t2", day: "Tue", value: 21.1 },
      { id: "t3", day: "Wed", value: 20.6 },
      { id: "t4", day: "Thu", value: 21.2 },
      { id: "t5", day: "Fri", value: 20.5 },
    ],
    status: "active",
    createdAt: "2026-04-09T09:00:00.000Z",
    motivationCadence: "Weekly",
    treatmentPlanImage:
      "https://images.unsplash.com/photo-1588776814546-daab30f310ce?auto=format&fit=crop&w=1200&q=80",
    milestones: [
      { id: "m1", tray: 15, title: "Review visit", reason: "Chewie use and seating check", status: "upcoming" },
      { id: "m2", tray: 16, title: "Recall appointment", reason: "Assess if additional trays are needed", status: "upcoming" },
    ],
  },
];

export const APP_STATE_STORAGE_KEY = "curecheck-shared-state-v2";

export function currency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function adherenceTone(score) {
  if (score >= 88) return "up";
  if (score >= 75) return "steady";
  return "down";
}

export function photoTone(status) {
  if (status === "Approved") return "good";
  if (status === "Review") return "warn";
  if (status === "Missing") return "bad";
  return "neutral";
}

export function formatDisplayDate(value) {
  return new Intl.DateTimeFormat("en-IN", {
    month: "short",
    day: "numeric",
  }).format(value);
}

export function addDays(baseDate, days) {
  const nextDate = new Date(baseDate);
  nextDate.setDate(nextDate.getDate() + days);
  return nextDate;
}

export function derivePhase(currentTray, totalTrays) {
  return `Week ${currentTray} of ${totalTrays}`;
}

export function buildPatientPriority(patient) {
  const hasMissingPhoto = patient.photos.some((photo) => photo.status === "Missing");
  const hasReviewPhoto = patient.photos.some((photo) => photo.status === "Review");
  const hasBalance = patient.balanceDue > 0;
  const onLastIssuedAligner = patient.lastAlignerIssued && patient.currentTray >= patient.lastAlignerIssued;
  const pendingMilestone = patient.milestones?.find((milestone) => milestone.tray <= patient.currentTray + 1 && milestone.status !== "done");

  if (onLastIssuedAligner) {
    return {
      level: "urgent",
      label: "Needs aligner supply",
      reason: "Patient is on the last aligner currently issued.",
    };
  }

  if (pendingMilestone) {
    return {
      level: "urgent",
      label: "Milestone due",
      reason: `${pendingMilestone.title}: ${pendingMilestone.reason}.`,
    };
  }

  if (hasMissingPhoto || patient.adherence < 78) {
    return {
      level: "urgent",
      label: "Urgent follow-up",
      reason: hasMissingPhoto
        ? "Missing photo angle needs resubmission."
        : "Low adherence needs intervention.",
    };
  }

  if (hasReviewPhoto || hasBalance) {
    return {
      level: "review",
      label: "Needs review",
      reason: hasReviewPhoto
        ? "Doctor review is pending."
        : "Outstanding balance needs follow-up.",
    };
  }

  return {
    level: "healthy",
    label: "Healthy",
    reason: "Treatment is progressing as expected.",
  };
}

export function sortPatientsForDoctor(patients) {
  const rank = { urgent: 0, review: 1, healthy: 2 };
  return [...patients].sort((a, b) => {
    const aPriority = buildPatientPriority(a);
    const bPriority = buildPatientPriority(b);

    if (rank[aPriority.level] !== rank[bPriority.level]) {
      return rank[aPriority.level] - rank[bPriority.level];
    }

    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });
}

export function createPatientFromOnboarding(form, mode = "active") {
  const totalTrays = Number(form.totalTrays || 1);
  const currentTray = Number(form.currentTray || 1);
  const trayChangeDays = Number(form.trayChangeDays || 7);
  const totalValue = Number(form.balanceTotal || 0);
  const amountPaid = Number(form.amountPaid || 0);
  const balanceDue = Math.max(0, totalValue - amountPaid);
  const createdAt = new Date().toISOString();
  const nextTrayDate = addDays(new Date(form.treatmentStart || createdAt), trayChangeDays);
  const isMinor = Number(form.patientAge || 0) < 18;
  const lastAlignerIssued = Number(form.lastAlignerIssued || totalTrays);
  const milestones = parseMilestones(form.milestones);

  return {
    id: `pt-${Date.now()}`,
    name: form.patientName || "New Patient",
    age: Number(form.patientAge || 0),
    plan: form.treatmentPlan || "Aligner plan",
    phase: derivePhase(currentTray, totalTrays),
    adherence: mode === "draft" ? 0 : 82,
    streak: 0,
    currentTray,
    totalTrays,
    trayChangeDays,
    lastAlignerIssued,
    nextTray: formatDisplayDate(nextTrayDate),
    nextTrayDate: nextTrayDate.toISOString(),
    skippedDays: 0,
    scheduleDelayDays: 0,
    wearTime: mode === "draft" ? "Pending" : "20.0 hrs/day",
    balanceDue,
    dueDate: balanceDue > 0 ? "Setup pending" : "Settled",
    doctor: form.doctorName || "Assigned doctor",
    city: form.city || "Not set",
    vibe: mode === "draft" ? "Draft setup" : "Newly onboarded",
    highlight:
      mode === "draft"
        ? "Draft case saved. Complete setup before inviting the patient."
        : "New patient setup created. Invite, reminders, and first review can now be scheduled.",
    whatsappTone: `${form.reminderTone} reminders.`,
    recoveryPrompt:
      "Lead with clinical clarity, patient reassurance, and one clear next step.",
    photos: [
      {
        id: `photo-${Date.now()}`,
        label: "Initial review set",
        status: "Missing",
        note: "Patient has not uploaded the first guided photo set yet.",
        color: "rose",
      },
    ],
    ledger: [
      {
        id: `ledger-${Date.now()}-1`,
        label: "Total treatment plan",
        amount: totalValue,
        status: "Planned",
      },
      {
        id: `ledger-${Date.now()}-2`,
        label: "Amount received",
        amount: amountPaid,
        status: amountPaid > 0 ? "Paid" : "Pending",
      },
      {
        id: `ledger-${Date.now()}-3`,
        label: `${form.paymentCadence} installment`,
        amount: Number(form.installmentAmount || 0),
        status: balanceDue > 0 ? "Due" : "Settled",
      },
    ],
    nudges: [
      {
        id: `nudge-${Date.now()}`,
        time: form.reminderTime || "19:30",
        title: "Welcome reminder",
        body: "Patient onboarding is complete. First reminder can be scheduled after invite acceptance.",
      },
    ],
    timeline: [
      { id: `time-${Date.now()}-1`, day: "Mon", value: 0 },
      { id: `time-${Date.now()}-2`, day: "Tue", value: 0 },
      { id: `time-${Date.now()}-3`, day: "Wed", value: 0 },
      { id: `time-${Date.now()}-4`, day: "Thu", value: 0 },
      { id: `time-${Date.now()}-5`, day: "Fri", value: 0 },
    ],
    status: mode,
    requiresGuardian: isMinor,
    guardianNeededReason: isMinor ? "Guardian contact and consent required." : "",
    inviteStatus: "Not invited",
    createdAt,
    notes: form.notes || "",
    requiredAngles: form.requiredAngles || "",
    photoCadence: form.photoCadence || "Weekly",
    paymentCadence: form.paymentCadence || "Monthly",
    motivationCadence: form.motivationCadence || "Twice weekly",
    treatmentPlanImage: form.treatmentPlanImage || "",
    milestones,
  };
}

export function parseMilestones(value) {
  if (!value?.trim()) return [];
  return value
    .split("\n")
    .map((line, index) => {
      const [trayPart, ...rest] = line.split(":");
      const trayNumber = Number(trayPart.replace(/[^\d]/g, ""));
      const detail = rest.join(":").trim();
      if (!trayNumber || !detail) return null;
      const [title, reason] = detail.split("-").map((part) => part.trim());
      return {
        id: `milestone-${index + 1}`,
        tray: trayNumber,
        title: title || `Visit before tray ${trayNumber}`,
        reason: reason || "Clinical review",
        status: "upcoming",
      };
    })
    .filter(Boolean);
}
