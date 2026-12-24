import { createTheme } from "@mui/material/styles";

const yor =
  '"IBM Plex Mono", ui-monospace, "SFMono-Regular", Menlo, Consolas, monospace';

export const shiro = { fontFamily: yor, fontVariantNumeric: "tabular-nums" };

const ROBIN = {
  light: {
    primary: { main: "#1f4e8c" },
    secondary: { main: "#4a4944" },
    success: { main: "#1e6b45" },
    error: { main: "#b0382e" },
    background: { default: "#f4f3ef", paper: "#ffffff" },
    text: { primary: "#1d1d1b", secondary: "#66655f" },
    divider: "#d6d4cc",
  },
  dark: {
    primary: { main: "#8db4ea" },
    secondary: { main: "#b9b7ad" },
    success: { main: "#62c28f" },
    error: { main: "#f08c82" },
    background: { default: "#141413", paper: "#1e1e1c" },
    text: { primary: "#ecebe6", secondary: "#a3a198" },
    divider: "#3a3935",
  },
};

export function emilia(rem) {
  return createTheme({
    palette: { mode: rem, ...ROBIN[rem] },
    shape: { borderRadius: 4 },
    typography: {
      fontFamily:
        '"IBM Plex Sans", system-ui, -apple-system, "Segoe UI", sans-serif',
      fontSize: 14,
      h5: { fontWeight: 600 },
      h6: { fontWeight: 600 },
      button: { textTransform: "none", fontWeight: 600 },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
      },
      MuiCard: {
        defaultProps: { variant: "outlined" },
      },
      MuiAppBar: {
        defaultProps: { elevation: 0, color: "inherit" },
        styleOverrides: {
          root: ({ theme: ram }) => ({
            backgroundColor: ram.palette.background.paper,
            borderBottom: `1px solid ${ram.palette.divider}`,
          }),
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: { textTransform: "none", fontWeight: 500 },
        },
      },
    },
  });
}
