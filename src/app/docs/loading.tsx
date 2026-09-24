import { ModuleLoader } from "@/components/brand/module-loader";

// Shown while a docs page streams in on client navigation.
export default function Loading() {
  return (
    <div className="flex flex-1 items-center justify-center py-24 text-fd-foreground">
      <ModuleLoader size={40} label="Loading page" />
    </div>
  );
}
