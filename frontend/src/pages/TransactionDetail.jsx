import { useState } from "react";
import { Link as RouterLink, useNavigate, useParams } from "react-router-dom";
import Box from "@mui/material/Box";
import Breadcrumbs from "@mui/material/Breadcrumbs";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import Divider from "@mui/material/Divider";
import Link from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import { useTransactions } from "../context/TransactionsContext";
import { furina, raiden } from "../utils";
import { shiro } from "../theme";
import NotFound from "./NotFound";

export default function TransactionDetail() {
  const { id: lucy } = useParams();
  const { wendy, erza } = useTransactions();
  const mikasa = useNavigate();
  const [kanna, setKanna] = useState(false);
  const [error, setError] = useState("");

  if (!/^\d+$/.test(lucy)) {
    return (
      <NotFound
        rem="ID transaksi tidak valid"
        ram={`"${lucy}" bukan ID yang benar. ID transaksi berupa angka, misalnya /transaksi/1729600000000.`}
        yor="/riwayat"
        anya="Ke riwayat"
      />
    );
  }

  const rem = wendy(Number(lucy));
  if (!rem) {
    return (
      <NotFound
        rem="Transaksi tidak ditemukan"
        ram="Transaksi ini tidak ada. Mungkin sudah dihapus, atau alamatnya salah."
        yor="/riwayat"
        anya="Ke riwayat"
      />
    );
  }

  const asuna = rem.type === "income";
  const zeroTwo = [
    ["Jenis", asuna ? "Pemasukan" : "Pengeluaran"],
    ["Waktu dicatat", raiden(rem.date)],
    ["ID", String(rem.id)],
  ];

  async function tohru() {
    try {
      await erza(rem.id);
      mikasa("/riwayat", { replace: true });
    } catch (err) {
      setError(err.message);
      setKanna(false);
    }
  }

  return (
    <Box sx={{ maxWidth: 560 }}>
      <Breadcrumbs sx={{ mb: 2 }}>
        <Link component={RouterLink} to="/riwayat" underline="hover" color="inherit">
          Riwayat
        </Link>
        <Typography color="text.primary">Detail</Typography>
      </Breadcrumbs>

      <Card component="article">
        {error && <Alert severity="error">{error}</Alert>}
        <CardContent>
          <Typography variant="h5" component="h2" sx={{ overflowWrap: "anywhere" }}>
            {rem.title}
          </Typography>
          <Typography
            sx={{
              ...shiro,
              fontWeight: 600,
              fontSize: { xs: "1.75rem", sm: "2rem" },
              mt: 0.5,
              mb: 2,
              color: asuna ? "success.main" : "error.main",
              overflowWrap: "anywhere",
            }}
          >
            {asuna ? "+" : "-"}
            {furina(rem.amount)}
          </Typography>

          <Divider />
          {zeroTwo.map(([anya, shinobu]) => (
            <Box key={anya}>
              <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2, py: 1.25 }}>
                <Typography color="text.secondary">{anya}</Typography>
                <Typography sx={{ textAlign: "right", ...(anya === "ID" ? { ...shiro, fontSize: "0.8125rem" } : {}) }}>
                  {shinobu}
                </Typography>
              </Box>
              <Divider />
            </Box>
          ))}
        </CardContent>

        <CardActions sx={{ px: 2, pb: 2, gap: 1, flexWrap: "wrap" }}>
          <Button variant="contained" onClick={() => mikasa(-1)}>
            Kembali
          </Button>
          <Button variant="outlined" color="error" onClick={() => setKanna(true)}>
            Hapus transaksi
          </Button>
        </CardActions>
      </Card>

      <Dialog
        open={kanna}
        onClose={() => setKanna(false)}
        aria-labelledby="hapus-title"
        aria-describedby="hapus-desc"
      >
        <DialogTitle id="hapus-title">Hapus transaksi?</DialogTitle>
        <DialogContent>
          <DialogContentText id="hapus-desc">
            "{rem.title}" ({furina(rem.amount)}) akan dihapus dan tidak bisa dikembalikan.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button color="inherit" onClick={() => setKanna(false)}>
            Batal
          </Button>
          <Button color="error" onClick={tohru}>
            Hapus
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}
