import {
  Box,
  List,
  ListItem,
  Typography,
  Link as MuiLink,
  Button,
  Menu,
  MenuItem,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { tokens } from "../theme";

const sideBar = [
  {
    name: "Accueil",
    href: "/",
  },
  {
    name: "A Props",
    href: "/apropos",
  },
  {
    name: "Services",
    href: "/services",
  },
  {
    name: "Portfolio",
    href: "/portfolio",
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

function SideBar() {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  const [open, setOpen] = useState(false);

  const handleClick = () => setOpen(!open);
  const handleClose = () => setOpen(false);

  return (
    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
      <Typography variant="h6" component={"div"}>
        <img
          src="https://www.easyartstart.com/wp-content/uploads/2024/04/house_drawing.png"
          style={{ width: 50, height: 50, borderRadius: "50%" }}
        />
      </Typography>
      <List sx={{ display: { xs: "none", md: "flex" } }}>
        {sideBar.map((item) => (
          <ListItem key={item.name} sx={{ width: "auto" }}>
            <NavLink
              to={item.href}
              style={({ isActive }) => ({
                "&:hover": { color: "#0606CF" },
                color: isActive ? "#FD1D1D" : "",
                textDecoration: isActive ? "underline" : "none",
              })}
            >
              {item.name}
            </NavLink>
          </ListItem>
        ))}
      </List>
      <Box
        sx={{
          display: {
            xs: "block",
            md: "none",
          },
        }}
      >
        <Button
          id="menu-button"
          aria-controls={open ? "menu-fullscreen" : undefined}
          aria-haspopup="true"
          aria-expanded={open ? "true" : undefined}
          onClick={handleClick}
          style={{
            color:
              theme.palette.mode === "dark"
                ? colors.grey[100]
                : colors.grey[800],
          }}
        >
          <MenuIcon />
        </Button>
        <Menu
          id="menu-fullscreen"
          aria-labelledby="menu-button"
          anchorReference="none"
          open={open}
          onClose={handleClose}
          PaperProps={{
            sx: {
              position: "fixed",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              maxHeight: "100vh",
              maxWidth: "100vw",
              backgroundColor: "#F5F5F5",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: 2,
            },
          }}
        >
         
          <Button onClick={handleClose} sx={{ fontSize: 50, fontWeight: "bold", color:"#0606CF" }}>x</Button>
          {sideBar.map((item) => (
            <MenuItem
              key={item.name}
              sx={{ width: "auto" }}
              onClick={handleClose}
            >
              <NavLink
                to={item.href}
                style={({ isActive }) => ({
                  "&:hover": { color: "#0606CF" },
                  color: isActive ? "#FD1D1D" : "#141499",
                  textDecoration: isActive ? "underline" : "none",
                })}
              >
                {item.name}
              </NavLink>
            </MenuItem>
          ))}
        </Menu>
      </Box>
    </Box>
  );
}

export default SideBar;
SideBar.jsx;
