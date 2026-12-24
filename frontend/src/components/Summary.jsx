import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { furina } from "../utils";
import { shiro } from "../theme";

function Rem({ rem, ram, yor }) {
  return (
    <Card>
      <CardContent sx={{ "&:last-child": { pb: 2 } }}>
        <Typography variant="body2" color="text.secondary">
          {rem}
        </Typography>
        <Typography sx={{ ...shiro, fontWeight: 500, color: yor, fontSize: { xs: "1rem", sm: "1.0625rem" } }}>
          {ram}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default function Summary({ kaguya, chika, holo }) {
  return (
    <Box
      component="section"
      aria-label="Ringkasan"
      sx={{
        display: "grid",
        gap: 2,
        gridTemplateColumns: { xs: "1fr", sm: "3fr 2fr" },
        mb: { xs: 2, sm: 3 },
      }}
    >
      <Card>
        <CardContent>
          <Typography variant="body2" color="text.secondary">
            Saldo
          </Typography>
          <Typography
            component="p"
            sx={{
              ...shiro,
              fontWeight: 600,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              fontSize: { xs: "2rem", sm: "2.5rem" },
              color: holo < 0 ? "error.main" : "text.primary",
              overflowWrap: "anywhere",
            }}
          >
            {furina(holo)}
          </Typography>
        </CardContent>
      </Card>

      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "1fr 1fr" }}>
        <Rem rem="Pemasukan" ram={furina(kaguya)} yor="success.main" />
        <Rem rem="Pengeluaran" ram={furina(chika)} yor="error.main" />
      </Box>
    </Box>
  );
}
