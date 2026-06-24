import React, { createContext, useContext } from "react";
import { campaignThemes } from "../campaigns/campaignThemes";
import { campaignConfig } from "../campaigns/campaignConfig";

const activeTheme =
  campaignThemes[
    campaignConfig.activeCampaign as keyof typeof campaignThemes
  ];

const ThemeContext = createContext(activeTheme);

export const ThemeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  return (
    <ThemeContext.Provider value={activeTheme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
