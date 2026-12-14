import type { ReactNode } from "react";

export function IPhoneMockup({ children }: { children: ReactNode }) {
  return (
    <span className="device">
      <span className="device-screen">{children}</span>
    </span>
  );
}
