import { Link as RouterLink, useLocation } from "react-router-dom";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import { shiro } from "../theme";

export default function NotFound({
  rem = "Halaman tidak ditemukan",
  ram,
  yor = "/",
  anya = "Ke beranda",
}) {
  const { pathname: kurisu } = useLocation();

  return (
    <Box sx={{ mt: { xs: 2, sm: 5 }, maxWidth: 540 }}>
      <Chip label="404" color="error" variant="outlined" sx={{ ...shiro, mb: 2 }} />
      <Typography variant="h5" component="h2" gutterBottom>
        {rem}
      </Typography>
      <Alert severity="error" variant="outlined" sx={{ mb: 3, overflowWrap: "anywhere" }}>
        {ram ?? `Alamat ${kurisu} tidak ada di aplikasi ini. Cek lagi penulisannya.`}
      </Alert>
      <Button component={RouterLink} to={yor} variant="contained">
        {anya}
      </Button>
    </Box>
  );
}
