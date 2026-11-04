import { ModuleLoader } from "@/components/brand/module-loader";

// Shown while a route outside the docs streams in on client navigation. The
// docs have their own, inside the docs layout.
export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center text-fd-foreground">
      <ModuleLoader size={40} label="Loading page" />
    </main>
  );
}
