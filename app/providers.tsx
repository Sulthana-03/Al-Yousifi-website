"use client";

import Link from "next/link";
import { LinkProvider } from "@astryxdesign/core/Link";
import { Theme } from "@astryxdesign/core/theme";
import { drawingOfficeTheme } from "../theme/drawing-office";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Theme theme={drawingOfficeTheme} mode="light">
      <LinkProvider component={Link}>{children}</LinkProvider>
    </Theme>
  );
}
