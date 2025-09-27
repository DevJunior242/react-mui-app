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

const items_services = [
  { name: "Application web", href: "web" },
  { name: "Application mobile", href: "mobile" },
  { name: "Portail web", href: "portail" },
  { name: "Audit et Cybersécurité", href: "audit" },
];
const items_services2 = [
  { name: "Referencement naturel", href: "naturel" },
  { name: "Publicité Google Ads.", href: "google" },
  { name: "Médias Sociaux.", href: "media" },
  { name: "Design graphique.", href: "design" },
  { name: "Formation.", href: "formation" },
];
function Services() {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  return (
    <Box sx={{ position: "relative", minHeight: "100vh" }}>
      <Container>
        <Typography variant="h4" component="div" sx={{ mb: 2 }}>
          Ce que nous faisons
        </Typography>

        <Typography
          component={"div"}
          sx={{ p: 2, marginBottom: "40px" }}
         >
          Nos Services Avec Switch Maker, comblez tous vos besoins en
          technologie et communication numérique grâce à nos experts chevronnés.
          Nous mettons l'accent sur une écoute attentive de vos besoins, des
          solutions personnalisées et une gestion de projet rigoureuse pour
          garantir la réussite de votre projet.
        </Typography>
      </Container>

      <Box
        sx={{
          backgroundImage:
            "url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSg_kTyW-ncmOlW4mHU_f83FKr23csd4D7p4w&s)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",

          height: "50vw",

          width: "100%",

          position: "relative",

          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Paper
          sx={{
            width: "400px",
            height: { xs: "300px", md: "600px" },
            background: "yellow",
            position: "absolute",
            top: "40%",
            left: "20%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            fontSize: {xs:'10px',md:'30px'},
            alignItems: "center",
          }}
          component={"p"}
          variant="body1"
        >
          <Typography marginTop={"20px"} variant="h6" component={"div"}>
            Nous sommes un groupe de personnes passionnées et motivées pour
          </Typography>
         
          <Typography variant="h6" marginTop={"20px"} component={"div"}>
            Nous sommes une équipe d'experts en technologie et en communication
            RÉACTIVITÉ, PRODUCTIVITÉ, CONTRÔLE IMMÉDIAT DES LIVRABLES, TRÈS
            FORTE PROXIMITÉ AVEC VOS MÉTIERS.
          </Typography>
        </Paper>
      </Box>
      <Box>
        <Typography
          variant="h1"
          component={"div"}
          sx={{ ml: 10, mt: { xs: 4 }, pb: 10,fontSize:{xs:12, md:30} }}
        >
          Offres technologiques
        </Typography>
        <Typography variant="p" component={"div"} sx={{ ml: 10 }}>
          web et mobile
        </Typography>
        {/* les lien ici */}
        <List>
          {items_services.map((item) => (
            <ListItem key={item.name} sx={{ width: "auto", ml: 10 }}>
              <MuiLink
                component={RouterLink}
                to={item.href}
                color="inherit"
                underline="none"
                sx={{
                  "&:hover": { color: "secondary.main" },
                  fontSize: "20px",
                  fontWeight: "bold",
                }}
                aria-current="page"
              >
                {item.name}
                <Divider />
              </MuiLink>
            </ListItem>
          ))}
        </List>
      </Box>

      <Outlet />
    </Box>
  );
}

export default Services;
