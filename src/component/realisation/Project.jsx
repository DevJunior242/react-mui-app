import React from "react";
import { Box, Grid, Typography } from "@mui/material";

const items = [
  {
    title: "Sourires sur le visage de nos clients LES CHIFFRES",
    exp: "4 ans d'expérience",
    livry: "200 projets réalisés",
    image:
      "https://www.theforage.com/blog/wp-content/uploads/2024/03/client-services-e1709741837781.jpg",
  },
];
function Project() {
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
            flexDirection: "column",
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
          }}
        >
          <Typography
            variant="h6"
            component={"div"}
            sx={{ mt: 2, position: "relative", zIndex: 1, fontSize: "50px" }}
          >
            {item.title}
          </Typography>
          <Typography
            variant="h6"
            component={"div"}
            sx={{
              mt: 2,
              position: "relative",
              zIndex: 1,
              border: "1px solid red",
              width: "200px",
              height: "100px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "30px",
            }}
          >
            {item.exp}
          </Typography>
          <Typography
            variant="h6"
            component={"div"}
            sx={{
              mt: 2,
              position: "relative",
              zIndex: 1,
              border: "1px solid red",
              width: "200px",
              height: "100px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "30px",
            }}
          >
            {item.livry}
          </Typography>
        </Box>
      ))}
    </Box>
  );
}

export default Project;
