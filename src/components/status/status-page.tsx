import Link from "next/link";
import type { ReactNode } from "react";
import { Mark } from "@/components/brand/mark";

export type StatusAction =
  | { label: string; href: string; primary?: boolean }
  | { label: string; onClick: () => void; primary?: boolean };

const PRIMARY =
  "rounded-lg bg-brand px-4 py-2 text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90";
const SECONDARY =
  "rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-fd-accent";

/**
 * The shared body of the 404 and error pages: the mark, an eyebrow, one
 * sentence of title, a short explanation and at most three actions. Laid out
 * like a landing section, so a dead end still reads as the same site.
 */
export function StatusPage({
  eyebrow,
  title,
  children,
  actions,
  showMark = true,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  actions: StatusAction[];
  showMark?: boolean;
}) {
  return (
    <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col items-start justify-center gap-6 px-6 py-24">
      {showMark ? (
        <Mark className="h-10 w-10 text-fd-foreground" />
      ) : null}
      <div className="flex flex-col gap-3">
        <p className="font-mono text-xs uppercase tracking-[0.14em] text-brand">
          {eyebrow}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h1>
        {children ? (
          <div className="max-w-[58ch] text-fd-muted-foreground">{children}</div>
        ) : null}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        {actions.map((a) =>
          "href" in a ? (
            <Link key={a.label} href={a.href} className={a.primary ? PRIMARY : SECONDARY}>
              {a.label}
            </Link>
          ) : (
            <button
              key={a.label}
              type="button"
              onClick={a.onClick}
              className={a.primary ? PRIMARY : SECONDARY}
            >
              {a.label}
            </button>
          ),
        )}
      </div>
    </section>
  );
}
