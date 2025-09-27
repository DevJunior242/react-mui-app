import {
  Box,
  Container,
  Divider,
  List,
  ListItem,
  Paper,
  Typography,
} from "@mui/material";
import React from "react";
import { Link as MuiLink, useTheme } from "@mui/material";
import { Outlet, Link as RouterLink } from "react-router-dom";
import { tokens } from "../../theme";
import Mission from "../realisation/Mission";
import Chiffre from "../realisation/Chiffre";

const items_Apropos = [
  { name: "Application web", href: "web" },
  { name: "Application mobile", href: "mobile" },
  { name: "Portail web", href: "portail" },
  { name: "Audit et Cybersécurité", href: "audit" },
];
const items_Apropos2 = [
  { name: "Referencement naturel", href: "naturel" },
  { name: "Publicité Google Ads.", href: "google" },
  { name: "Médias Sociaux.", href: "media" },
  { name: "Design graphique.", href: "design" },
  { name: "Formation.", href: "formation" },
];
function Apropos() {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box sx={{ position: "relative", minHeight: "100vh" }}>
      <Container>
        <Typography variant="h4" component="div" sx={{ mb: 2 }}>
          A Propos de nous
        </Typography>

        <Typography
          component={"div"}
          sx={{ p: 2, marginBottom: "40px", pb: { xs: 10, md: 2 } }}
        >
          Nous sommes une entreprise de développement technologique et de
          marketing numérique présente sur sept (10) pays et sur deux (5)
          continents et avec plus de dix ans d’expérience.
        </Typography>
      </Container>

      <Box
        sx={{
          backgroundImage:
            "url(https://www.manhattantechsupport.com/wp-content/uploads/2019/09/office.jpg)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
          height: "100vw",
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",

          "&::after": {
            content: '""',
            position: "absolute",
            top: 0,
            right: 0,
            left: 0,
            bottom: 0,
            backgroundColor: "rgba(0,0,0,0)",
            transition: "background-color .5 ease-in-out",
          },
          "&:hover::after": {
            backgroundColor: "rgba(6, 6, 229, 0.8)",
          },
        }}
      >
        <Paper
          sx={{
            width: "400px",
            height: "400px",
            background: "orange",
            position: "absolute",
            top: "40%",
            left: "20%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            fontSize: "30px",
            alignItems: "center",
          }}
          component={"p"}
          variant="body1"
        >
          <Typography
            variant="h6"
            marginTop={"20px"}
            component={"div"}
            fontSize={"30px"}
            fontWeight={"bold"}
            color={"#fff"}
            sx={{ ml:{xs:15}, fontSize:{xs:20,md:30} }}
          >
            Nous mettons en premier lieu l'attention attentive de vos besoins,
            des solutions personnalisées et une gestion de projet rigoureuse
            pour garantir la réussite de votre projet.
          </Typography>
        </Paper>
      </Box>

      <Mission />
      <Chiffre />
    </Box>
  );
}

export default Apropos;
