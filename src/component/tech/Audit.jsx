import { Box, Typography } from "@mui/material";
import React from "react";

function Audit() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: { xs: "flex-start", md: "flex-end" },
        alignItems: { xs: "flex-start", md: "end" },
        mt: { md: -25 },
      }}
    >
      <Typography
        variant="h6"
        component={"div"}
        sx={{ mr: { md: 50 }, fontWeight: "bold", fontSize: "30px" }}
      >
        Audit IT et Cybersécurité.{" "}
      </Typography>
      <Typography
        variant="p"
        component={"div"}
        sx={{ ml: { xs: 4 }, color: "orange", width: { md: "50%" } }}
      >
        Mettez en évidence les faiblesses et les vulnérabilités de vos systèmes
        d’information et définissez des axes d’amélioration pour en relever les
        niveaux de sécurité
      </Typography>
      <Typography
        variant="p"
        component={"div"}
        sx={{ ml: { xs: 4 }, width: { md: "50%" } }}
      >
        Nous faisons un diagnostic de l’état de sécurité de votre système
        d’information actuel pour en révéler d’éventuels failles ou
        dysfonctionnements qui pourraient compromettre vos activités. Nous vous
        garantissons ainsi la disponibilité du système d’information,
        l’intégrité de vos données, la confidentialité des accès, et de déceler
        les vulnérabilités du SI afin d’en maitriser les risques.
      </Typography>
      <Typography
        variant="p"
        component={"div"}
        sx={{ ml: { xs: 4 }, width: { md: "50%" } }}
      >
        Faire réaliser régulièrement des audits de sécurité informatique est la
        clé pour sécuriser les données de votre organisation.
      </Typography>
    </Box>
  );
}

export default Audit;
