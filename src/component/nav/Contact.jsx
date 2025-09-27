import { FacebookOutlined } from "@mui/icons-material";
import {
  Paper,
  Typography,
  Box,
  Button,
  useTheme,
  Container,
  TextField,
  IconButton,
} from "@mui/material";
import React from "react";
import FacebookIcon from "@mui/icons-material/Facebook";
import MailIcon from "@mui/icons-material/Mail";
import XIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";
import GitHubIcon from "@mui/icons-material/GitHub";
function Contact() {
  const theme = useTheme();
  return (
    <Box>
      <Box
        sx={{
          backgroundImage:
            "url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQJduYkofuIGEixa8Ojrdi4yNgUd2OukTAhwA&s)",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "50vw",
          width: "100%",
          position: "relative",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 0,
          color: "#fff",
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
            backgroundColor: "rgba(62, 12, 101, 0.02)",
          },
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.5)",
          }}
        />

        <Typography
          variant="body1"
          component={"div"}
          sx={{
            position: "relative",
            zIndex: 1,
            color:
              theme.palette.mode === "dark"
                ? theme.palette.grey[100]
                : theme.palette.grey[900],
            fontSize: "50px",
            textAlign: "center",
          }}
        >
         </Typography>
      </Box>
      <Container
        sx={{
          display: "flex",
          alignItems: "center",
          flexDirection:{xs:"column",md:"row"},
          justifyContent: { xs: "flex-start", md: "space-between" },
          gap: 2,
          mt: 5,
          maxWidth: "500px",
        }}
      >
        <Paper elevation={3}>
          <Typography variant="h6" component={"div"}>
            nous contacter
          </Typography>

          <TextField
            label="nom"
            name="nom"
            type="text"
            variant="outlined"
            size="small"
            fullWidth
            required
            sx={{ mt: 2 }}
          />
          <TextField
            label="email"
            type="email"
            name="email"
            variant="outlined"
            size="small"
            fullWidth
            required
            sx={{ mt: 2 }}
          />
          <TextField
            label="message"
            type="text"
            name="message"
            variant="outlined"
            size="small"
            fullWidth
            required
            sx={{ mt: 2 }}
          />
          <Button variant="contained" color="primary" sx={{ mt: 2 }}>
            Contact
          </Button>
        </Paper>
        <Paper elevation={3} sx={{ width: {xs:"100%",md:"50%"} }}>
          <Typography
            variant="h6"
            component={"div"}
            sx={{ textAlign: "center", mb: 2 }}
          >
            nos reseaux sociaux
          </Typography>
          <Typography
            component={"div"}
            sx={{
              fontSize: "20px",
              lineHeight: "30px",
              color: "grey",
              textAlign: "center",
            }}
          >
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae
            laborum voluptas eligendi dolores. Repellat distinctio iusto eum
            nesciunt qui praesentium eveniet voluptatem alias adipisci soluta.
            Necessitatibus modi soluta fuga sed!
          </Typography>
          <IconButton>
            <FacebookIcon />
          </IconButton>
          <IconButton>
            <MailIcon />
          </IconButton>
          <IconButton>
            <XIcon />
          </IconButton>{" "}
          <IconButton>
            <GitHubIcon />
          </IconButton>{" "}
          <IconButton>
            <InstagramIcon />
          </IconButton>
        </Paper>
      </Container>
    </Box>
  );
}

export default Contact;
