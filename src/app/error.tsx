"use client";

import { useEffect } from "react";
import { StatusPage } from "@/components/status/status-page";

// Catches a render error below the root layout. The layout, fonts and theme
// still load, so the page keeps the site's look.
export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col">
      <StatusPage
        eyebrow="Error"
        title="This page failed to render."
        actions={[
          { label: "Try again", onClick: reset, primary: true },
          { label: "Docs", href: "/docs" },
          { label: "Report it", href: "https://github.com/ulo-rs/ulo/issues" },
        ]}
      >
        <p>
          Retrying renders it again. If it fails a second time, an issue with
          the address and the reference below lets it be traced.
        </p>
        {error.digest ? (
          <p className="mt-3 font-mono text-xs">Reference: {error.digest}</p>
        ) : null}
      </StatusPage>
    </main>
  );
}
