"use client";

import StyledComponentsRegistry from "@/lib/styles/registry";
import { appTheme, elementalTheme } from "@/lib/styles/theme";
import { ThemeProvider as ElementalThemeProvider } from "@fortum/elemental-ui";
import { PropsWithChildren } from "react";
import { ThemeProvider } from "styled-components";

export function RootProviders({ children }: PropsWithChildren) {
  return (
    <ThemeProvider theme={appTheme}>
      <StyledComponentsRegistry>
        <ElementalThemeProvider theme={elementalTheme}>
          {children}
        </ElementalThemeProvider>
      </StyledComponentsRegistry>
    </ThemeProvider>
  );
}
