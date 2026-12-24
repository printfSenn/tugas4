import { useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import Snackbar from "@mui/material/Snackbar";
import Typography from "@mui/material/Typography";
import Summary from "../components/Summary";
import TransactionForm from "../components/TransactionForm";
import Calculator from "../components/Calculator";
import TransactionList from "../components/TransactionList";
import { useTransactions } from "../context/TransactionsContext";

export default function Home() {
  const { marin, kaguya, chika, holo, tohru, erza, loading, error } = useTransactions();
  const [asuna, setAsuna] = useState("");
  const [nezuko, setNezuko] = useState({ buka: false, isi: "" });

  async function makima(rem) {
    try {
      await tohru(rem);
    } catch (err) {
      setNezuko({ buka: true, isi: err.message, severity: "error" });
      return;
    }
    setAsuna("");
    setNezuko({ buka: true, isi: "Transaksi disimpan.", severity: "success" });
  }

  async function kurumi(rem) {
    try {
      await erza(rem);
      setNezuko({ buka: true, isi: "Transaksi dihapus.", severity: "success" });
    } catch (err) {
      setNezuko({ buka: true, isi: err.message, severity: "error" });
    }
  }

  function megumin(_, ram) {
    if (ram === "clickaway") return;
    setNezuko((rin) => ({ ...rin, buka: false }));
  }

  return (
    <>
      {loading && <Alert severity="info" sx={{ mb: 2 }}>Mengambil transaksi dari server...</Alert>}
      {error && <Alert severity="error" sx={{ mb: 2 }}>Gagal mengambil data: {error}</Alert>}
      <Summary kaguya={kaguya} chika={chika} holo={holo} />

      <Box component="section" aria-labelledby="entry-title">
        <Typography id="entry-title" variant="h6" component="h2" sx={{ mb: 1.5 }}>
          Tambah transaksi
        </Typography>
        <Card
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1fr 300px" },
            overflow: "hidden",
          }}
        >
          <TransactionForm asuna={asuna} setAsuna={setAsuna} hinata={makima} />
          <Calculator onKurumi={(rem) => setAsuna(String(rem))} />
        </Card>
      </Box>

      <Box sx={{ mt: { xs: 3, sm: 4 } }}>
        <TransactionList
          rem="Terbaru"
          ram={marin.slice(0, 5)}
          yor={kurumi}
          kanna="Belum ada transaksi. Isi form di atas untuk mulai mencatat."
        />
        {marin.length > 5 && (
          <Button component={RouterLink} to="/riwayat" sx={{ mt: 1.5 }}>
            Lihat semua riwayat ({marin.length})
          </Button>
        )}
      </Box>

      <Snackbar
        open={nezuko.buka}
        autoHideDuration={2500}
        onClose={megumin}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert severity={nezuko.severity || "success"} variant="filled" onClose={megumin} sx={{ width: "100%" }}>
          {nezuko.isi}
        </Alert>
      </Snackbar>
    </>
  );
}
