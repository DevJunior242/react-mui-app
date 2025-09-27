import { Box, Container, Typography } from "@mui/material";

function Mission() {
  return (
    <Box position={"relative"} sx={{ mt: 10 }}>
      <Typography
        variant="h2"
        component="h2"
        fontWeight={"bold"}
        gutterBottom
        sx={{ ml: { xs: 2, sm: 6 } }}
      >
        Missions
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
          mt: 2,
          justifyContent: { xs: "flex-start", md: "space-between" },
        }}
      >
        <Container
          sx={{
            gap: 2,
          }}
        >
          <Typography
            variant="h4"
            component="div"
            sx={{
              mt: 2,
              
              border: "1px solid gray",
              width: "50%",
            }}
          >
            nos missions
          </Typography>
          <Typography
            variant="h4"
            component="div"
            sx={{
              mt: 2,
               
              border: "1px solid gray",
              width: "50%",
             }}
          >
           nos realisations
          </Typography>
        </Container>
        <Container>
          <Typography>Nos filiales</Typography>
          <Typography variant="h4" component="div">
            Plus proche, plus réactif{" "}
          </Typography>{" "}
        </Container>
      </Box>
    </Box>
  );
}

export default Mission;
