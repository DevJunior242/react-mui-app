import { Box, Button, Paper, Typography } from "@mui/material";
import React from "react";
import { useTheme } from "@mui/material/styles";
import { ArrowRightAltOutlined } from "@mui/icons-material";
import ArrowRightAltOutlinedIcon from "@mui/icons-material/ArrowRightAltOutlined";
function LeftPage() {
  const theme = useTheme();

  return (
    <Box>
      <Box
        data-aos="flip-up"
        sx={{
          display: "flex",
          justifyContent: "flex-start",
          marginTop: "70px",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 2,
            width: "600px",
            height: "200px",
            backgroundColor:
              theme.palette.mode === "dark"
                ? theme.palette.grey[800]
                : theme.palette.grey[100],
          }}
        >
          <Typography
            variant="subtitle1"
            component={"div"}
            sx={{ textAlign: "center" }}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem optio
            minus in eos doloremque? Dicta voluptatum at quae, illum facere
            nihil iusto! Unde, itaque fugit suscipit quia assumenda quos
            nostrum.
          </Typography>
          <Typography sx={{ display: "flex", justifyContent: "flex-end" }}>
            <Button
              variant="contained"
              sx={{ mt: 2, display: "flex", alignItems: "center", gap: 1 }}
            >
              premium
              <ArrowRightAltOutlined />
            </Button>
          </Typography>
        </Paper>
      </Box>
      <Box
        data-aos="zoom-in"
        sx={{
          display: "flex",
          justifyContent: "flex-end",
          marginTop: "200px",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 2,
            width: "600px",
            height: "200px",
            background: "linear-gradient(to top right, #42FD1D, #7976AB)",
          }}
        >
          <Typography
            variant="subtitle1"
            component={"div"}
            sx={{ textAlign: "center" }}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem optio
            minus in eos doloremque? Dicta voluptatum at quae, illum facere
            nihil iusto! Unde, itaque fugit suscipit quia assumenda quos
            nostrum.
          </Typography>
        </Paper>
      </Box>
      <Box
        data-aos="zoom-in"
        sx={{
          display: "flex",
          justifyContent: "flex-center",
          marginTop: "200px",
        }}
      >
        <Paper
          elevation={3}
          sx={{
            p: 2,
            width: "600px",
            height: "200px",
            background: "linear-gradient(to bottom right, #FD1D1D, #211DFD)",
          }}
        >
          <Typography
            variant="subtitle1"
            component={"div"}
            sx={{ textAlign: "center" }}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Autem optio
            minus in eos doloremque? Dicta voluptatum at quae, illum facere
            nihil iusto! Unde, itaque fugit suscipit quia assumenda quos
            nostrum.
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
}

export default LeftPage;
