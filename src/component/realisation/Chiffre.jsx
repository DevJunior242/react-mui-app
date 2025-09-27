import React from "react";
import { Box, Grid, Typography } from "@mui/material";

const items = [
  {
    title: "nos chifffres",
    exp: "4 ans d'expérience",
    livry: "200 projets réalisés",
    rec: "50 recompenses",
    continent: "5 continents",
    filiale: "10 filiales",
    image:
      "https://cake.com/empowered-team/wp-content/uploads/2024/12/A-Non-Tech-Project-Manager-Could-Hinder-Company-Productivity-cover-1110x583.jpg",
  },
];
function Chiffre() {
  return (
    <Box sx={{ mt: 10 }}>

      {items.map((item) => (
        <Box
          key={item.title}
          sx={{
            backgroundImage: `url(${item.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            position: "relative",
            display: "flex",

            justifyContent: "center",
            alignItems: "center",
            textAlign: "center",

            height: "600px",
            cursor: "pointer",
            width: "100%",

            "&::after": {
              content: '""',
              position: "absolute",
              top: 0,
              right: 0,
              bottom: 0,
              left: 0,
              backgroundColor: "rgba(0,0,0,0)",
              transition: "background-color .3s ease",
            },
            "&:hover::after": {
              backgroundColor: "rgba(38, 9, 166, 0.8)",
            },
            color: "#fff",
            zIndex: 0,
          }}
        >
          <Grid
            container
            spacing={3}
            sx={{
              maxWidth: "900px",
              zIndex: 1,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            
            {[item.continent, item.filiale, item.exp, item.livry, item.rec].map(
              (value, index) => (
                <Grid item xs={12} sm={6} md={4} key={index}>
                  <Box
                    sx={{
                       border: "2px solid red",
                      height: "100px",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      fontSize: "30px",
                       
                    }}
                  >
                    {value}
                  </Box>
                </Grid>
              )
            )}
          </Grid>
        </Box>
      ))}
    </Box>
  );
}

export default Chiffre;
