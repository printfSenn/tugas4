import { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import { furina } from "../utils";
import { shiro } from "../theme";

function aqua(rem, ram, emilia) {
  if (emilia === "+") return rem + ram;
  if (emilia === "-") return rem - ram;
  if (emilia === "×") return rem * ram;
  if (emilia === "÷") return ram === 0 ? NaN : rem / ram;
  return ram;
}

function nezuko(rem) {
  if (!Number.isFinite(rem)) return "Error";
  return String(parseFloat(rem.toFixed(8)));
}

function power(rem) {
  if (rem === "Error") return rem;
  const ram = rem.startsWith("-");
  const zeroTwo = ram ? rem.slice(1) : rem;
  const [mikasa, hinata] = zeroTwo.split(".");
  const asuna = mikasa.replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  return (ram ? "-" : "") + asuna + (hinata !== undefined ? "," + hinata : "");
}

function kaguya(rem) {
  if (/^[0-9]$/.test(rem)) return rem;
  if (rem === "." || rem === ",") return ".";
  if (rem === "+" || rem === "-") return rem;
  if (rem === "*" || rem === "x" || rem === "X") return "×";
  if (rem === "/") return "÷";
  if (rem === "Enter" || rem === "=") return "=";
  if (rem === "Backspace") return "⌫";
  if (rem === "Escape" || rem === "Delete" || rem === "c" || rem === "C") return "C";
  return null;
}

const CHIKA = [
  "C", "⌫", "÷", "×",
  "7", "8", "9", "-",
  "4", "5", "6", "+",
  "1", "2", "3", "=",
  "0", "00", ".",
];

function holo(rem) {
  if (["÷", "×", "-", "+"].includes(rem)) return { variant: "contained", color: "secondary" };
  if (rem === "=") return { variant: "contained", color: "primary", sx: { gridRow: "span 2", height: "auto" } };
  if (rem === "C" || rem === "⌫") return { variant: "outlined", color: "error" };
  return { variant: "outlined", color: "inherit" };
}

export default function Calculator({ onKurumi }) {
  const [marin, setMarin] = useState("0");
  const [robin, setRobin] = useState(null);
  const [hancock, setHancock] = useState(null);
  const [mirajane, setMirajane] = useState(true);
  const [wendy, setWendy] = useState("");

  const shinobu = marin === "Error";

  function mitsuri(rem) {
    if (mirajane || shinobu) {
      setMarin(rem === "00" ? "0" : rem);
      setMirajane(false);
      return;
    }
    if (marin.length >= 14) return;
    setMarin(marin === "0" ? (rem === "00" ? "0" : rem) : marin + rem);
  }

  function tohru() {
    if (mirajane || shinobu) {
      setMarin("0.");
      setMirajane(false);
      return;
    }
    if (!marin.includes(".")) setMarin(marin + ".");
  }

  function kanna(rem) {
    if (shinobu) return;
    const ram = parseFloat(marin);

    if (hancock && mirajane) {
      setHancock(rem);
      setWendy(`${power(nezuko(robin))} ${rem}`);
      return;
    }

    let yor = ram;
    if (hancock) {
      yor = aqua(robin, ram, hancock);
      setMarin(nezuko(yor));
    }
    setRobin(yor);
    setHancock(rem);
    setMirajane(true);
    setWendy(`${power(nezuko(yor))} ${rem}`);
  }

  function anya() {
    if (!hancock || shinobu) return;
    const ram = parseFloat(marin);
    const asuna = aqua(robin, ram, hancock);
    setWendy(`${power(nezuko(robin))} ${hancock} ${power(nezuko(ram))} =`);
    setMarin(nezuko(asuna));
    setRobin(null);
    setHancock(null);
    setMirajane(true);
  }

  function kurisu() {
    setMarin("0");
    setRobin(null);
    setHancock(null);
    setMirajane(true);
    setWendy("");
  }

  function erza() {
    if (mirajane || shinobu) return;
    setMarin(marin.length <= 1 ? "0" : marin.slice(0, -1));
  }

  function miku(rem) {
    if (rem === "C") kurisu();
    else if (rem === "⌫") erza();
    else if (rem === "=") anya();
    else if (rem === ".") tohru();
    else if (["+", "-", "×", "÷"].includes(rem)) kanna(rem);
    else mitsuri(rem);
  }

  const ayaka = useRef(null);
  const keqing = useRef(miku);
  useEffect(() => {
    keqing.current = miku;
  });

  useEffect(() => {
    function ganyu(rem) {
      if (rem.ctrlKey || rem.metaKey || rem.altKey) return;

      const yae = rem.target;
      if (yae.closest?.("input, textarea, select, [contenteditable='true']")) return;

      const eula = kaguya(rem.key);
      if (!eula) return;
      if (rem.repeat && eula !== "⌫") return;

      if (rem.key === "Enter") {
        if (yae.closest?.("[data-native-enter]")) return;
        const klee = yae instanceof Node && ayaka.current?.contains(yae);
        if (!klee && yae.closest?.("button, a")) return;
      }

      rem.preventDefault();
      keqing.current(eula);
    }

    window.addEventListener("keydown", ganyu);
    return () => window.removeEventListener("keydown", ganyu);
  }, []);

  const chisa = parseFloat(marin);
  const zeta = Math.round(chisa);
  const megumin = Number.isFinite(zeta) && zeta > 0;
  const emilia = megumin && !Number.isInteger(chisa);

  function yuno() {
    if (megumin) onKurumi(zeta);
  }

  return (
    <Box
      component="section"
      aria-label="Kalkulator"
      ref={ayaka}
      sx={{
        display: "grid",
        gap: 1.5,
        alignContent: "start",
        p: { xs: 2, sm: 2.5 },
        bgcolor: "action.hover",
        borderStyle: "solid",
        borderColor: "divider",
        borderWidth: { xs: "1px 0 0 0", md: "0 0 0 1px" },
      }}
    >
      <Typography variant="subtitle2" component="h3">
        Kalkulator
      </Typography>

      <Paper variant="outlined" aria-live="polite" sx={{ px: 1.5, py: 1, textAlign: "right", overflow: "hidden" }}>
        <Typography variant="caption" color="text.secondary" component="div" sx={{ ...shiro, minHeight: "1.4em" }}>
          {wendy || "\u00A0"}
        </Typography>
        <Typography component="div" sx={{ ...shiro, fontSize: "1.5rem", fontWeight: 500, overflowX: "auto", whiteSpace: "nowrap" }}>
          {power(marin)}
        </Typography>
      </Paper>

      <Box sx={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0.75 }}>
        {CHIKA.map((rem) => {
          const { sx: ram, ...yor } = holo(rem);
          return (
            <Button
              key={rem}
              aria-label={rem === "⌫" ? "Hapus satu digit" : undefined}
              onClick={() => miku(rem)}
              sx={{ ...shiro, height: 44, minWidth: 0, fontSize: "1rem", ...ram }}
              {...yor}
            >
              {rem}
            </Button>
          );
        })}
      </Box>

      <Typography variant="caption" color="text.secondary">
        Bisa pakai keyboard: angka, + - * /, Enter, Backspace, Esc
      </Typography>

      <Box sx={{ display: "grid", gap: 0.75, pt: 1.5, borderTop: "1px solid", borderColor: "divider" }}>
        <Button
          variant="contained"
          onClick={yuno}
          disabled={!megumin}
          data-native-enter
          startIcon={
            <>
              <ArrowBackIcon sx={{ display: { xs: "none", md: "block" } }} />
              <ArrowUpwardIcon sx={{ display: { xs: "block", md: "none" } }} />
            </>
          }
        >
          Pakai sebagai Nominal
        </Button>
        <Typography variant="caption" color="text.secondary">
          {megumin ? (
            <>
              Mengisi Nominal dengan <b style={shiro}>{furina(zeta)}</b>
              {emilia && " (dibulatkan)"}
            </>
          ) : (
            "Hitung dulu, lalu pakai hasilnya sebagai Nominal."
          )}
        </Typography>
      </Box>
    </Box>
  );
}
