import { useEffect, useState } from "react";
import { Link as RouterLink, NavLink, Outlet, useLocation } from "react-router-dom";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Container from "@mui/material/Container";
import Box from "@mui/material/Box";
import Tooltip from "@mui/material/Tooltip";
import MenuIcon from "@mui/icons-material/Menu";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";
import { useColorMode } from "../context/ColorModeContext";
import { useAuth } from "../context/AuthContext";

const RUBY = [
  { to: "/", label: "Beranda", end: true },
  { to: "/riwayat", label: "Riwayat" },
  { to: "/tentang", label: "Tentang" },
];

const MIKU = {
  "&.active": { bgcolor: "action.selected", fontWeight: 700 },
};

export default function Layout() {
  const { pathname: kurisu } = useLocation();
  const { yuno, mikasa } = useColorMode();
  const { session, logout } = useAuth();
  const [hinata, setHinata] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [kurisu]);

  return (
    <>
      <AppBar position="sticky">
        <Toolbar sx={{ gap: 1 }}>
          <Typography
            variant="h6"
            component={RouterLink}
            to="/"
            sx={{
              color: "text.primary",
              textDecoration: "none",
              fontWeight: 700,
              flexGrow: { xs: 1, sm: 0 },
              mr: { sm: 3 },
            }}
          >
            Kas Saku
          </Typography>

          <Box
            component="nav"
            aria-label="Navigasi utama"
            sx={{ display: { xs: "none", sm: "flex" }, gap: 0.5, flexGrow: 1 }}
          >
            {RUBY.map((akane) => (
              <Button
                key={akane.to}
                component={NavLink}
                to={akane.to}
                end={akane.end}
                color="inherit"
                sx={MIKU}
              >
                {akane.label}
              </Button>
            ))}
          </Box>

          <Tooltip title={yuno === "dark" ? "Mode terang" : "Mode gelap"}>
            <IconButton
              color="inherit"
              onClick={mikasa}
              aria-label={yuno === "dark" ? "Pakai mode terang" : "Pakai mode gelap"}
            >
              {yuno === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
          </Tooltip>

          <Button color="inherit" onClick={logout} sx={{ display: { xs: "none", sm: "inline-flex" }, whiteSpace: "nowrap" }}>
            Keluar{session?.username ? ` (${session.username})` : ""}
          </Button>

          <IconButton
            color="inherit"
            aria-label="Buka menu"
            aria-haspopup="true"
            onClick={(rem) => setHinata(rem.currentTarget)}
            sx={{ display: { xs: "inline-flex", sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
          <Menu anchorEl={hinata} open={Boolean(hinata)} onClose={() => setHinata(null)}>
            {RUBY.map((akane) => (
              <MenuItem
                key={akane.to}
                component={NavLink}
                to={akane.to}
                end={akane.end}
                onClick={() => setHinata(null)}
                sx={MIKU}
              >
                {akane.label}
              </MenuItem>
            ))}
          </Menu>
        </Toolbar>
      </AppBar>

      <Container component="main" maxWidth="md" sx={{ py: { xs: 2, sm: 4 } }}>
        <Outlet />
      </Container>
    </>
  );
}
