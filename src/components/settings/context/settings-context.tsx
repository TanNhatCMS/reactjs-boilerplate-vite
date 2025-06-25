import { createContext, useContext } from "react";
import type { SettingsContextProps } from "../types";

// Settings Context
export const SettingsContext = createContext<SettingsContextProps | undefined>(
  undefined
);

// Hook để sử dụng Settings Context
export const useSettingsContext = (): SettingsContextProps => {
  const context = useContext(SettingsContext);

  if (context === undefined) {
    throw new Error(
      "useSettingsContext phải được sử dụng trong SettingsProvider"
    );
  }

  return context;
};

// Display name cho debugging
SettingsContext.displayName = "SettingsContext";
