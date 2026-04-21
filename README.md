# CureCheck Aligners

A Next.js product prototype for aligner compliance tracking with:

- patient experience
- doctor dashboard
- doctor onboarding flow
- shared mock case state across routes
- patient-specific URL pattern via `/patient/[patientId]`

## Local development

```bash
npm install
npm run dev
```

## Current routes

- `/`
- `/doctor`
- `/doctor/onboarding`
- `/patient`
- `/patient/[patientId]`

## Current status

This is still a prototype. The UI flows are connected through shared local state, but real multi-tenant use from anywhere will require:

- authentication
- database persistence
- tenant/clinic scoping
- patient invite/access flow
- deployment
