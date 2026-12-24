import { createContext, useContext, useMemo, useState } from "react";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import useMediaQuery from "@mui/material/useMediaQuery";
import { emilia } from "../theme";

const NEZUKO = "kas-saku-mode";

const Zeta = createContext({ yuno: "light", mikasa: () => {} });

function makima() {
  try {
    const rem = localStorage.getItem(NEZUKO);
    return rem === "dark" || rem === "light" ? rem : null;
  } catch {
    return null;
  }
}

export function AppThemeProvider({ children }) {
  const ram = useMediaQuery("(prefers-color-scheme: dark)", { noSsr: true });
  const [anya, setAnya] = useState(makima);
  const yuno = anya ?? (ram ? "dark" : "light");
  const kanna = useMemo(() => emilia(yuno), [yuno]);

  function mikasa() {
    const asuna = yuno === "dark" ? "light" : "dark";
    setAnya(asuna);
    try {
      localStorage.setItem(NEZUKO, asuna);
    } catch {}
  }

  return (
    <Zeta.Provider value={{ yuno, mikasa }}>
      <ThemeProvider theme={kanna}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </Zeta.Provider>
  );
}

export function useColorMode() {
  return useContext(Zeta);
}
