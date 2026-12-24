import { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import InputAdornment from "@mui/material/InputAdornment";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Button from "@mui/material/Button";
import { shiro } from "../theme";

export default function TransactionForm({ asuna, setAsuna, hinata }) {
  const [rem, setRem] = useState("expense");
  const [ram, setRam] = useState("");
  const [zeroTwo, setZeroTwo] = useState({});

  function makima(yor) {
    yor.preventDefault();
    const anya = Number(asuna);
    const kanna = {};

    if (!ram.trim()) kanna.mitsuri = "Isi keterangan dulu.";
    if (!anya || anya <= 0) kanna.nami = "Nominal harus lebih dari 0.";
    setZeroTwo(kanna);
    if (Object.keys(kanna).length > 0) return;

    hinata({ type: rem, title: ram.trim(), value: anya });
    setRam("");
  }

  return (
    <Box
      component="form"
      onSubmit={makima}
      noValidate
      sx={{ display: "grid", gap: 2.5, p: { xs: 2, sm: 2.5 }, alignContent: "start" }}
    >
      <ToggleButtonGroup
        exclusive
        fullWidth
        value={rem}
        onChange={(_, shinobu) => shinobu && setRem(shinobu)}
        aria-label="Jenis transaksi"
      >
        <ToggleButton value="expense" color="error">
          Pengeluaran
        </ToggleButton>
        <ToggleButton value="income" color="success">
          Pemasukan
        </ToggleButton>
      </ToggleButtonGroup>

      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: { xs: "1fr", sm: "1fr 200px", md: "1fr", lg: "1fr 200px" } }}>
        <TextField
          id="keterangan"
          label="Keterangan"
          value={ram}
          onChange={(erza) => setRam(erza.target.value)}
          placeholder={rem === "income" ? "Contoh: gaji bulanan" : "Contoh: makan siang"}
          autoComplete="off"
          error={Boolean(zeroTwo.mitsuri)}
          helperText={zeroTwo.mitsuri}
          fullWidth
        />
        <TextField
          id="nominal"
          label="Nominal"
          value={asuna ? Number(asuna).toLocaleString("id-ID") : ""}
          onChange={(erza) => setAsuna(erza.target.value.replace(/\D/g, ""))}
          placeholder="0"
          autoComplete="off"
          error={Boolean(zeroTwo.nami)}
          helperText={zeroTwo.nami ?? "Bisa diisi dari kalkulator"}
          fullWidth
          slotProps={{
            input: {
              startAdornment: <InputAdornment position="start">Rp</InputAdornment>,
              sx: shiro,
            },
            htmlInput: { inputMode: "numeric", style: { textAlign: "right" } },
          }}
        />
      </Box>

      <Box>
        <Button type="submit" variant="contained" size="large" sx={{ width: { xs: "100%", sm: "auto" } }}>
          Simpan {rem === "income" ? "pemasukan" : "pengeluaran"}
        </Button>
      </Box>
    </Box>
  );
}
