import "./globals.css";
import { AppStateProvider } from "./components/app-state-provider";

export const metadata = {
  title: "CureCheck Aligners",
  description:
    "A dual-sided aligner compliance MVP for patients and doctors with payments, tray tracking, WhatsApp nudges, and photo reviews.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AppStateProvider>{children}</AppStateProvider>
      </body>
    </html>
  );
}
