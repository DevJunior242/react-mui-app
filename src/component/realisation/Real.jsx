import { Box, Grid, Typography } from "@mui/material";
import { desc } from "framer-motion/client";
const items = [
  {
    title: "BECOME A REAL ESTATE AGENT",
    desc: "Become a real estate agent",
    image:
      "https://www.switch-maker.com/storage/applications/October2022/3lSgMH63J96kKuWjhNj5.jpg",
  },
  {
    title: "REAL ESTATE AGENT",
    image:
      "https://www.switch-maker.com/storage/applications/October2022/cnROvI1pTdigeFxe2pSR.jpg",
  },
  {
    title: "REAL ESTATE AGENT",
    image:
      "https://www.switch-maker.com/storage/applications/October2022/QkpZK0Hl9pCRJkkXn4MI.jpg",
  },
  {
    title: "BECOME A REAL ESTATE AGENT",
    desc: "Become a real estate agent",
    image:
      "https://www.switch-maker.com/storage/applications/September2022/dDbOXORSFKmBE6X1P8N4.jpg",
  },
  {
    title: "BE A REAL ESTATE AGENT",
    desc: "Become a real estate agent",
    image:
      "https://www.switch-maker.com/storage/applications/September2022/c0t9GYPNut7IDyopPuEt.jpg",
  },
  {
    title: "BECOME A REAL ESTATE AGENT",
    image:
      "https://www.switch-maker.com/storage/applications/September2022/dDbOXORSFKmBE6X1P8N4.jpg",
  },
  {
    title: "BECOME A REAL ESTATE AGENT",
    desc: "Become a real estate agent",
    image:
      "https://www.switch-maker.com/storage/applications/September2022/dDbOXORSFKmBE6X1P8N4.jpg",
  },
];

function Real() {
  return (
    <>
      <Box sx={{ mt: 10, px: 4 }}>
        <Typography
          variant="h2"
          component="h2"
          gutterBottom
          sx={{
            ml: 10,
            fontSize: { xs: 20, md: 30 },
          }}
        >
          REAL ESTATE AGENT
        </Typography>
        <Typography variant="div" component="p" gutterBottom>
          Become a real estate agent
        </Typography>
        <Grid container spacing={2} sx={{ mt: 10}}>
          {items.map((item) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              lg={3}
              key={item.title}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <Box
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
                  margin: "auto",
                  width: "400px",
                  height: "600px",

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
                    backgroundColor: "rgba(70, 36, 174, 0.8)",
                  },
                }}
              >
                <Typography
                  variant="h6"
                  component={"div"}
                  sx={{ mt: 2, position: "relative", zIndex: 1 }}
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
                    "&:hover": {
                      top: "-20px",
                      left: "-20px",
                      right: "-20px",
                      bottom: "-20px",
                    },
                  }}
                >
                  {item.desc}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </>
  );
}

export default Real;
