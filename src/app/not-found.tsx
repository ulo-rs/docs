import type { Metadata } from "next";
import { StatusPage } from "@/components/status/status-page";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col">
      <StatusPage
        eyebrow="404"
        title="No page at this address."
        actions={[
          { label: "Docs", href: "/docs", primary: true },
          { label: "Home", href: "/" },
        ]}
      >
        <p>
          Pages that moved redirect to their new address, so this one was
          removed or never existed.
        </p>
      </StatusPage>
    </main>
  );
}
