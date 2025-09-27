import { Box, Typography } from "@mui/material";
import React from "react";

function Portail() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: {xs:"flex-start",md:"flex-end"},
        alignItems: {xs:"flex-start",md:"end"},
        mt: { md: -25 },
      }}
    >
      <Typography
        variant="h6"
        component={"div"}
        sx={{  mr:{md:50}, fontWeight: "bold", fontSize: "30px" }}
      >
        Portail Web.
      </Typography>
      <Typography
        variant="p"
        component={"div"}
        sx={{ m: 4, color: "orange", width: "50%" }}
      >
        Lancez un site web à la hauteur de votre image, de votre marque et de
        vos objectifs
      </Typography>
      <Typography variant="p" component={"div"} sx={{ m: 4, width: "50%" }}>
        Peu importe la taille de votre entreprise, votre secteur d'activité, ou
        votre clientèle cible, avoir un site web personnalisé vous permettra
        toujours d'améliorer votre visibilité, vos ventes et vos résultats. Nous
        avons déjà créé plus de 300 sites web au cours des dernières années .
        Notre agence est spécialisée en création de site web sur mesure et vous
        accompagne tout au long du projet et même après sa livraison.
      </Typography>
    </Box>
  );
}

export default Portail;
