import { Link as RouterLink } from "react-router-dom";
import Box from "@mui/material/Box";
import Link from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Typography from "@mui/material/Typography";
import { shiro } from "../theme";

const RUBY = [
  ["/", "Beranda: ringkasan saldo, form tambah transaksi, kalkulator"],
  ["/riwayat", "Semua transaksi, bisa difilter lewat ?jenis=income atau ?jenis=expense"],
  ["/transaksi/:id", "Detail satu transaksi (parameter dinamis, divalidasi)"],
  ["/tentang", "Halaman ini"],
  ["*", "Fallback 404 untuk alamat yang tidak dikenal"],
];

export default function About() {
  return (
    <Box sx={{ maxWidth: 720 }}>
      <Typography variant="h6" component="h2" gutterBottom>
        Tentang Kas Saku
      </Typography>
      <Typography sx={{ mb: 3 }}>
        Aplikasi React untuk mencatat pemasukan dan pengeluaran, dengan kalkulator bawaan. Tampilan
        memakai Material UI dengan tema kustom (terang dan gelap). Data transaksi diambil dan disimpan
        lewat REST API Express tugas 4 dengan autentikasi JWT.
      </Typography>

      <Typography variant="h6" component="h2" gutterBottom>
        Daftar rute
      </Typography>
      <TableContainer component={Paper} variant="outlined" sx={{ mb: 3 }}>
        <Table size="small" aria-label="Daftar rute">
          <TableHead>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Path</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Keterangan</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {RUBY.map(([rem, ram]) => (
              <TableRow key={rem}>
                <TableCell sx={{ ...shiro, fontSize: "0.8125rem", whiteSpace: "nowrap" }}>{rem}</TableCell>
                <TableCell>{ram}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Typography>
        Coba alamat yang salah:{" "}
        <Link component={RouterLink} to="/transaksi/abc">/transaksi/abc</Link>,{" "}
        <Link component={RouterLink} to="/transaksi/123">/transaksi/123</Link>, atau{" "}
        <Link component={RouterLink} to="/halaman-ngawur">/halaman-ngawur</Link>.
      </Typography>
    </Box>
  );
}
