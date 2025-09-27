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
import { Routes, Route, Outlet, Link as RouterLink } from "react-router-dom";
import { tokens } from "../../theme";

import Real from "../realisation/Real";
import Project from "../realisation/Project";
import ListRealisation from "../realisation/ListRealisation";

const items_services = [
  {
    name: "quelques un",
    href: "quelque",
    image: "https://avatars.githubusercontent.com/u/198650678?s=280&v=4",
    des: "Plateforme de gestion des processus de passation des marchés",
  },

  {
    name: "Application web",
    href: "web",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRv7tlsaLDiLmhMT_yLoM_gNOd_pQQpcaoSHQ&s",
    desc: "Get this image on: gettyimages.com | License details",
  },
  {
    name: "Application mobile",
    href: "mobile",
    image:
      "https://techcrunch.com/wp-content/uploads/2020/11/GettyImages-1211125072.jpg",
    desc: "Get this image on: gettyimages.com | License details",
  },
  {
    name: "Portail web",
    href: "portail",
    image: "https://avatars.githubusercontent.com/u/198650678?s=280&v=4",
    des: "Plateforme de gestion des processus de passation des marchés",
  },
  {
    name: "Audit et Cybersécurité",
    href: "audit",
    image:
      "https://cdn.prod.website-files.com/62d539593504f1e73d2c19b6/644568d067b7ef100a3c1eaf_decide%20a%20method%20of%20communication.png",
    des: "Plateforme de gestion des processus de passation des marchés",
  },
];

function Portfolio() {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);
  return (
    <Box sx={{ position: "relative", minHeight: "100vh" }}>
      <Container>
        <Typography variant="h4" component="div" sx={{ mb: 2 }}>
          Un aperçu de ce que nous savons faire{" "}
        </Typography>
        <Typography
          variant="h4"
          component="div"
          sx={{ mb: 2, fontWeight: "bold" }}
        >
          Portfolio{" "}
        </Typography>

        <Typography component={"div"} sx={{ ml: 2, pb: 30 }}>
          Nous plaçons la culture de nos clients au cœur de notre collaboration
          pour concevoir des sites et applications uniques en accord avec leurs
          objectifs commerciaux. Nous travaillons ensemble pour développer des
          solutions personnalisées alignées avec leur culture et leur stratégie
          de résultats.
        </Typography>
      </Container>

      <Box
        sx={{
          backgroundImage:
            "url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlsDRXBYi4wgnVgIIZ8vBC5I6_NLBGGfwaGQ&s)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",

          height: "50vw",

          width: "100%",

          position: "relative",
          opacity: 0.9,

          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Paper
          sx={{
            width: "500px",
            height: "500px",
            background: "orange",
            position: "absolute",
            top: "20%",
            left: "30%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            fontSize: "30px",
            alignItems: "center",
          }}
          component={"p"}
          variant="body1"
        >
          <Typography marginTop={"20px"} variant="h6" component={"div"}>
            L'AGILITÉ, UNE ÉTAT D'ESPRIT AVANT TOUT !{" "}
          </Typography>

          <Typography
            variant="h6"
            marginTop={"20px"}
            component={"div"}
            fontSize={"50px"}
          >
            Co-créer pour offrir l'expérience totale
          </Typography>
        </Paper>
      </Box>
      <Box>
        <Typography
          variant="h2"
          component={"div"}
          sx={{
            ml: 10,
             fontSize: { xs: 20, md: 30 },
            mt: { xs: 20, md: 0 },
          }}
        >
          LE CATALOGUE
        </Typography>
        <Typography>Des réussites qui en disent long</Typography>
      </Box>

      <Outlet />

      <Real />
      <Project />
      <ListRealisation />
    </Box>
  );
}

export default Portfolio;
