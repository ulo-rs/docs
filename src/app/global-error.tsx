"use client";

import "./globals.css";
import { StatusPage } from "@/components/status/status-page";

// Replaces the root layout when the layout itself throws, so it renders its own
// <html> and <body> and cannot rely on the theme provider.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          // The theme provider is gone with the root layout; follow the OS.
          dangerouslySetInnerHTML={{
            __html:
              "if(matchMedia('(prefers-color-scheme: dark)').matches)document.documentElement.classList.add('dark')",
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-fd-background text-fd-foreground antialiased">
        <StatusPage
          eyebrow="Error"
          title="The site failed to load."
          actions={[
            { label: "Try again", onClick: reset, primary: true },
            { label: "Report it", href: "https://github.com/ulo-rs/ulo/issues" },
          ]}
        >
          <p>
            Retrying loads it again. If it fails a second time, an issue with
            the address and the reference below lets it be traced.
          </p>
          {error.digest ? (
            <p className="mt-3 font-mono text-xs">Reference: {error.digest}</p>
          ) : null}
        </StatusPage>
      </body>
    </html>
  );
}
