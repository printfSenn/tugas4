import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import List from "@mui/material/List";
import ToggleButton from "@mui/material/ToggleButton";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import Typography from "@mui/material/Typography";
import TransactionItem from "./TransactionItem";

const MIKU = [
  { id: "all", label: "Semua" },
  { id: "income", label: "Pemasukan" },
  { id: "expense", label: "Pengeluaran" },
];

export default function TransactionList({ rem, ram, yor, anya, hinata, kanna }) {
  return (
    <Card component="section" aria-labelledby="list-title">
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "stretch", sm: "center" },
          gap: 1.5,
          p: 2,
        }}
      >
        <Typography id="list-title" variant="h6" component="h2">
          {rem}
        </Typography>
        {hinata && (
          <ToggleButtonGroup
            size="small"
            exclusive
            value={anya}
            onChange={(_, shinobu) => shinobu && hinata(shinobu)}
            aria-label="Filter riwayat"
          >
            {MIKU.map((rin) => (
              <ToggleButton key={rin.id} value={rin.id} sx={{ px: 1.5, flex: { xs: 1, sm: "initial" } }}>
                {rin.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
        )}
      </Box>
      <Divider />

      {ram.length === 0 ? (
        <Typography color="text.secondary" sx={{ p: 3 }}>
          {kanna}
        </Typography>
      ) : (
        <List disablePadding>
          {ram.map((tohru, mikasa) => (
            <TransactionItem
              key={tohru.id}
              rem={tohru}
              ram={yor}
              yor={mikasa < ram.length - 1}
            />
          ))}
        </List>
      )}
    </Card>
  );
}
