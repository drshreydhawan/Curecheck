"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { APP_STATE_STORAGE_KEY, initialPatients, sortPatientsForDoctor } from "../lib/mock-data";

const AppStateContext = createContext(null);

function safeParse(value, fallback) {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

export function AppStateProvider({ children }) {
  const [patients, setPatients] = useState(initialPatients);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = safeParse(window.localStorage.getItem(APP_STATE_STORAGE_KEY), null);
    if (saved?.patients?.length) {
      setPatients(saved.patients);
    }
    setIsReady(true);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !isReady) return;
    window.localStorage.setItem(APP_STATE_STORAGE_KEY, JSON.stringify({ patients }));
  }, [patients, isReady]);

  const value = useMemo(
    () => ({
      isReady,
      patients,
      doctorPatients: sortPatientsForDoctor(patients),
      setPatients,
      updatePatient(patientId, updater) {
        setPatients((current) =>
          current.map((patient) => (patient.id === patientId ? updater(patient) : patient)),
        );
      },
      createPatient(patient) {
        setPatients((current) => [patient, ...current]);
      },
    }),
    [isReady, patients],
  );

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return context;
}
