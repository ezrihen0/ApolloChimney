"use client";

import { useEffect } from "react";

import { trackThankYouView } from "@/lib/analytics/events";

export function ThankYouAnalytics() {
  useEffect(() => {
    trackThankYouView();
  }, []);

  return null;
}
