"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

import { MobileActionDock } from "@/components/mobile-action-dock";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

type SiteChromeProps = {
  children: ReactNode;
};

export function SiteChrome({ children }: SiteChromeProps) {
  const pathname = usePathname() || "/";

  if (pathname.startsWith("/admin")) {
    return <>{children}</>;
  }

  return (
    <>
      <SiteHeader />
      <main className="site-main">{children}</main>
      <SiteFooter />
      <MobileActionDock />
    </>
  );
}
