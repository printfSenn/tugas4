import { Link as RouterLink } from "react-router-dom";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import { furina, nahida } from "../utils";
import { shiro } from "../theme";

export default function TransactionItem({ rem, ram, yor }) {
  const asuna = rem.type === "income";

  return (
    <ListItem disablePadding divider={yor}>
      <ListItemButton component={RouterLink} to={`/transaksi/${rem.id}`} sx={{ gap: 2, py: 1.25 }}>
        <ListItemText
          primary={rem.title}
          secondary={nahida(rem.date)}
          sx={{ minWidth: 0, m: 0 }}
          slotProps={{ primary: { noWrap: true } }}
        />
        <Typography
          sx={{
            ...shiro,
            fontWeight: 500,
            whiteSpace: "nowrap",
            color: asuna ? "success.main" : "error.main",
          }}
        >
          {asuna ? "+" : "-"}
          {furina(rem.amount)}
        </Typography>
      </ListItemButton>
      <IconButton
        aria-label={`Hapus ${rem.title}`}
        onClick={() => ram(rem.id)}
        sx={{ mx: 1 }}
      >
        <DeleteOutlineIcon />
      </IconButton>
    </ListItem>
  );
}
