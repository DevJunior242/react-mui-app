import { Route, Routes } from "react-router-dom";
import "./App.css";
import Accueil from "./component/nav/Accueil";
import Apropos from "./component/nav/Apropos";
import Services from "./component/nav/Services";
import Portfolio from "./component/nav/Portfolio";
import Contact from "./component/nav/Contact";
import { useMode, colorModeContext } from "./theme";
import { useEffect, useState } from "react";
import "aos/dist/aos.css";
import AOS from "aos";
import {
  ThemeProvider,
  CssBaseline,
  Box,
  Container,
  Typography,
} from "@mui/material";
import Topbar from "./component/Header/Topbar";
import FooterPage from "./component/FooterPage";
import SideBar from "./component/SideBar";
import ScrollComponent from "./component/ScrollComponent";
import Mobile from "./component/tech/Mobile";
import Portail from "./component/tech/Portail";
import Audit from "./component/tech/Audit";
import Web from "./component/tech/Web";
import Design from "./component/com/Design";
import Media from "./component/com/Media";
import Pub from "./component/com/Pub";
import Formation from "./component/com/Formation";
import Naturel from "./component/com/Naturel";
import LinearProgress from "@mui/material/LinearProgress";
import FullBorderedGrid from "./FullBorderedGrid";

function App() {
  const [progress, setProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let value = 0;
    const timer = setInterval(() => {
      value += 50;
      setProgress(value);

      if (value >= 100) {
        clearInterval(timer);
        setIsLoading(false);
      }
    }, 3000);
  }, []);
  const [theme, colorMode] = useMode();

  useEffect(() => {
    AOS.init();
  }, []);
  return (
    <>
      <colorModeContext.Provider value={colorMode}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          {isLoading ? (
            <Box>
              {" "}
              <LinearProgress
                variant="determinate"
                value={progress}
                sx={{ background: "blue", mb: 4 }}
              />
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "100vh",
                  textAlign: "center",
                }}
              >
                <Container>
                  <Typography variant="body1" component="div" sx={{ mb: 2 }}>
                    Chargement...
                  </Typography>
                  <Typography variant="body1" component="div" sx={{ mb: 2 }}>
                    Merci de patienter...
                  </Typography>
                </Container>
              </Box>
            </Box>
          ) : (
            <div className="app">
              <Topbar />
              <SideBar />
              <main>
                <Routes>
                  <Route path="/" element={<Accueil />} />
                  <Route path="apropos" element={<Apropos />} />
                  <Route path="services" element={<Services />}>
                    <Route index element={<Portail />} />

                    <Route path="web" element={<Web />} />
                    <Route path="mobile" element={<Mobile />} />
                    <Route path="portail" element={<Portail />} />
                    <Route path="audit" element={<Audit />} />
                    <Route path="design" element={<Design />} />
                    <Route path="naturel" element={<Naturel />} />
                    <Route path="google" element={<Pub />} />
                    <Route path="media" element={<Media />} />
                    <Route path="formation" element={<Formation />} />
                  </Route>

                  <Route path="/portfolio" element={<Portfolio />} />
                  <Route path="/contact" element={<Contact />} />
                </Routes>
              </main>
               <FooterPage />
              <ScrollComponent />
            </div>
          )}
        </ThemeProvider>
      </colorModeContext.Provider>
    </>
  );
}

export default App;
