import { Box, List, ListItem, Typography } from "@mui/material";
import React from "react";

function Mobile() {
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
        Application Mobile.
      </Typography>
      <Typography
        variant="p"
        component={"div"}
        sx={{ ml: { xs: 4 }, color: "orange", width:{md:"50%"} }}
      >
        Des réponses innovantes à des problématiques quotidiennes
      </Typography>
      <Typography
        variant="p"
        component={"div"}
        sx={{ ml: { xs: 4 }, width: { md: "50%" } }}
      >
        Notre agence a l'expérience d’appréhender les spécificités de n’importe
        quel secteur d’activité. Nous développons des applications mobiles
        personnalisées, dont les thématiques possibles sont nombreuses :
      </Typography>
      <List sx={{ listStyleType: "disc", pl: 2 }}>
        <ListItem
          sx={{ display: "list-item", "&::marker": { color: "orange" } }}
        >
          Applications métiers : gestion de production, le suivi, les échanges,
          la mise en relation, etc.
        </ListItem>
        <ListItem
          sx={{ display: "list-item", "&::marker": { color: "orange" } }}
        >
          Loisir, Commerce : jeux, social, médias, boutique, marketplace
        </ListItem>
        <ListItem
          sx={{ display: "list-item", "&::marker": { color: "orange" } }}
        >
          Service : suivi médical, agricole, ou service en ligne{" "}
        </ListItem>{" "}
        <ListItem
          sx={{ display: "list-item", "&::marker": { color: "orange" } }}
        >
          Banking : mobile money, portefeuille électronique{" "}
        </ListItem>
      </List>
    </Box>
  );
}

export default Mobile;
