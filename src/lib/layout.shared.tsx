import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { Lockup } from "@/components/brand/mark";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: <Lockup className="h-[22px] w-auto" />,
    },
    githubUrl: "https://github.com/ulo-rs/ulo",
  };
}
