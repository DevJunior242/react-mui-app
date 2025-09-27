import { Box, Typography } from "@mui/material";
import React from "react";

function Web() {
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
        sx={{  mr:{md:50}, fontWeight: "bold", fontSize: "30px" }}
      >
        Application Web.
      </Typography>
      <Typography
        variant="p"
        component={"div"}
        sx={{ mr: { xs: 12, md: 8 }, m: 4, color: "orange", width: "50%" }}
      >
        Avec une application web métier sur mesure, vous économiserez temps et
        argent en augmentant productivité et performance
      </Typography>
      <Typography
        variant="p"
        component={"div"}
        sx={{ mr: { xs: 12, md: 8 }, m: 4, color: "orange", width: "50%" }}
      >
        Positionné parmi les meilleurs de l’industrie dans le développement de
        services en ligne (e-services) ou le développement d'applications web
        métier sur mesure, nous cumulons plus de dix (10) ans d’expérience
        durant lesquelles nous avons transformé et aidé plusieurs organisations.
        Nos services de développement de services en ligne et de développement
        d’applications web vous permettront d'accélérer et/ou d’automatiser vos
        processus, d’améliorer votre productivité et éventuellement vos
        résultats et l'expérience de vos utilisateurs.
      </Typography>
    </Box>
  );
}

export default Web;
