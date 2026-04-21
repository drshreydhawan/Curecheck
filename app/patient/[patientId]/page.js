import { PatientExperience } from "../../components/demo-app";

export default function PatientScopedPage({ params }) {
  const { patientId } = params;
  return <PatientExperience patientId={patientId} locked />;
}
