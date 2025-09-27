import { Box, List, ListItem, Link as MuiLink, useTheme } from "@mui/material";
import React from "react";
import { Link as RouterLink } from "react-router-dom";
const footer_items = [
  { text: "Accueil", link: "/" },
  { text: "A propos", link: "/apropos" },
  { text: "Services", link: "/services" },
  { text: "Portfolio", link: "/portfolio" },
  { text: "Contact", link: "/contact" },
  { text: "Github", link: "https://github.com/devjunior" },
  { text: "LinkedIn", link: "https://www.linkedin.com/in/devjunior/" },
  { text: "Twitter", link: "https://twitter.com/dev_junior" },
  { text: "Instagram", link: "https://www.instagram.com/devjunior/" },
  { text: "Facebook", link: "https://www.facebook.com/devjunior" },
  {
    text: "Youtube",
    link: "https://www.youtube.com/channel/UC1x0w6-g4q6r8z-8-0-3-2-9",
  },
  { text: "Blog", link: "https://devjunior.github.io/" },
];

function FooterPage() {
  const theme = useTheme();
  //const colors = tokens(theme.palette.mode);

  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(100px,1fr))",
        width: "100%",
        backgroundColor:
          theme.palette.mode === "dark"
            ? theme.palette.grey[900]
            : theme.palette.grey[100],
        color:
          theme.palette.mode === "dark"
            ? theme.palette.grey[100]
            : theme.palette.grey[900],
        bottom: 0,
        textAlign: "center",
        height: "auto",
        p: 2,
        marginTop: "400px",
      }}
    >
      <Box sx={{ flexFlow: 1 }}>
        <List>
          {footer_items.map((item) => (
            <ListItem key={item.text} sx={{ width: "auto" }}>
              <MuiLink
                component={RouterLink}
                to={item.link}
                underline="none"
                color="inherit"
                sx={{ "&:hover": { color: "primary.main" } }}
              >
                {item.text}
              </MuiLink>
            </ListItem>
          ))}
        </List>
      </Box>
      <Box>
        <List>
          {footer_items.map((item) => (
            <ListItem key={item.text} sx={{ width: "auto" }}>
              <MuiLink
                component={RouterLink}
                to={item.link}
                underline="none"
                color="inherit"
                sx={{ "&:hover": { color: "primary.main" } }}
              >
                {item.text}
              </MuiLink>
            </ListItem>
          ))}
        </List>
      </Box>{" "}
      <Box>
        <List>
          {footer_items.map((item) => (
            <ListItem key={item.text} sx={{ width: "auto" }}>
              <MuiLink
                component={RouterLink}
                to={item.link}
                underline="none"
                color="inherit"
                sx={{ "&:hover": { color: "primary.main" } }}
              >
                {item.text}
              </MuiLink>
            </ListItem>
          ))}
        </List>
      </Box>
      <Box>
        <List>
          {footer_items.map((item) => (
            <ListItem key={item.text} sx={{ width: "auto" }}>
              <MuiLink
                component={RouterLink}
                to={item.link}
                underline="none"
                color="inherit"
                sx={{ "&:hover": { color: "white" } }}
              >
                {item.text}
              </MuiLink>
            </ListItem>
          ))}
        </List>
      </Box>
    </Box>
  );
}

export default FooterPage;
