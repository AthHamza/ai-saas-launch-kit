import { ImageResponse } from "next/og";

// Route segment configuration: executes generation inside Edge Runtime for maximum performance
export const runtime = "edge";

// Image response dimension values (favicon standard format)
export const size = {
  width: 32,
  height: 32,
};

// Target image mime-type format output
export const contentType = "image/png";

/**
 * Dynamic Favicon Generator Component.
 * Automatically outputs logo PNG bytes compiled via Next.js OG image handlers,
 * rendering a stylized brand letter graphic.
 */
export default function Icon() {
  return new ImageResponse(
    (
      // Dynamic inline CSS visual markup rendering logo typography and gradient backdrop
      <div
        style={{
          fontSize: 20,
          background: "linear-gradient(to right, #6366f1, #a855f7)",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          borderRadius: "8px",
          fontWeight: "bold",
        }}
      >
        L
      </div>
    ),
    // Configures bounds mapping attributes
    {
      ...size,
    }
  );
}
