import { ImageResponse } from "next/og";

import { siteConfig } from "@/lib/site-data";

export const alt = "Apollo Chimney & Fireplace — Ottawa chimney, fireplace, and WETT service";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

const GOLD = "#D4AF37";
const DARK = "#1A1A1A";
const CREAM = "#FDFBF7";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          background: DARK,
          color: CREAM,
          fontFamily: "sans-serif",
          padding: "36px",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRadius: "28px",
            padding: "44px 52px",
            background: DARK,
            border: `2px solid ${GOLD}`,
          }}
        >
          <div
            style={{
              display: "flex",
              width: "100%",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <div
                style={{
                  display: "flex",
                  fontSize: "18px",
                  letterSpacing: "6px",
                  textTransform: "uppercase",
                  color: GOLD,
                  fontWeight: 700,
                }}
              >
                Ottawa · Ontario
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: "64px",
                  fontWeight: 800,
                  lineHeight: 1,
                  letterSpacing: "2px",
                  color: CREAM,
                }}
              >
                APOLLO
              </div>
              <div
                style={{
                  display: "flex",
                  fontSize: "22px",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  color: GOLD,
                }}
              >
                Chimney & Fireplace
              </div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                borderRadius: "999px",
                padding: "12px 22px",
                border: `1px solid ${GOLD}`,
                fontSize: "18px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                color: GOLD,
              }}
            >
              Licensed · Insured · WETT
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
              maxWidth: "980px",
            }}
          >
            <div
              style={{
                display: "flex",
                fontSize: "52px",
                lineHeight: 1.12,
                fontWeight: 800,
                color: CREAM,
              }}
            >
              Gas fireplace repair, chimney service, and WETT inspections.
            </div>
            <div
              style={{
                display: "flex",
                fontSize: "26px",
                lineHeight: 1.35,
                color: CREAM,
                opacity: 0.88,
              }}
            >
              Serving Ottawa, Kanata, Barrhaven, Orleans, Stittsville, and Manotick.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              width: "100%",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div style={{ display: "flex", gap: "12px" }}>
              {["WETT Inspection", "Chimney Repair", "Chimney Cleaning", "Gas Repair"].map((item) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    borderRadius: "999px",
                    padding: "10px 16px",
                    background: GOLD,
                    color: DARK,
                    fontSize: "20px",
                    fontWeight: 700,
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px" }}>
              <div style={{ display: "flex", fontSize: "28px", fontWeight: 700, color: CREAM }}>
                {siteConfig.phoneDisplay}
              </div>
              <div style={{ display: "flex", fontSize: "18px", color: GOLD }}>
                {siteConfig.serviceRadius}
              </div>
            </div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
