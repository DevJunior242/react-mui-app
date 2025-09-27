import {
  Box,
  Paper,
  Typography,
  Button,
  Rating,
  Pagination,
  useTheme,
  Grid,
  Card,
} from "@mui/material";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import { useState } from "react";
import LeftPage from "../page/LeftPage";
const items = [
  {
    title: "maison vip",
    description: "une maison de luxe avec piscine et jardin",
    image:
      "https://www.bhg.com/thmb/H9VV9JNnKl-H1faFXnPlQfNprYw=/1799x0/filters:no_upscale():strip_icc()/white-modern-house-curved-patio-archway-c0a4a3b3-aa51b24d14d0464ea15d36e05aa85ac9.jpg",
    price: "200$",
  },
  {
    title: "appartement",
    description: "un appartement moderne en centre ville",
    image:
      "https://www.bhg.com/thmb/H9VV9JNnKl-H1faFXnPlQfNprYw=/1799x0/filters:no_upscale():strip_icc()/white-modern-house-curved-patio-archway-c0a4a3b3-aa51b24d14d0464ea15d36e05aa85ac9.jpg",
    price: "100$",
  },
  {
    title: "villa",
    description: "une villa spacieuse avec vue sur la mer",
    image:
      "https://www.bhg.com/thmb/H9VV9JNnKl-H1faFXnPlQfNprYw=/1799x0/filters:no_upscale():strip_icc()/white-modern-house-curved-patio-archway-c0a4a3b3-aa51b24d14d0464ea15d36e05aa85ac9.jpg",
    price: "300$",
  },
  {
    title: "chalet",
    description: "un chalet confortable à la montagne",
    image:
      "https://www.bhg.com/thmb/H9VV9JNnKl-H1faFXnPlQfNprYw=/1799x0/filters:no_upscale():strip_icc()/white-modern-house-curved-patio-archway-c0a4a3b3-aa51b24d14d0464ea15d36e05aa85ac9.jpg",
    price: "150$",
  },
  {
    title: "bungalow",
    description: "un bungalow exotique près de la plage",
    price: "180$",
    image:
      "https://www.bhg.com/thmb/H9VV9JNnKl-H1faFXnPlQfNprYw=/1799x0/filters:no_upscale():strip_icc()/white-modern-house-curved-patio-archway-c0a4a3b3-aa51b24d14d0464ea15d36e05aa85ac9.jpg",
  },
  {
    title: "manoir",
    description: "un manoir historique avec un grand parc",
    image:
      "https://www.bhg.com/thmb/qV5RriBh_aiLlk3lcqLugT8iBC0=/750x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-669106120-73ac360d342c445e9c9e093d536be657.jpg",

    price: "400$",
  },
  {
    title: "studio",
    description: "un studio cosy pour les voyageurs solos",
    price: "80$",
    image:
      "https://www.bhg.com/thmb/qV5RriBh_aiLlk3lcqLugT8iBC0=/750x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-669106120-73ac360d342c445e9c9e093d536be657.jpg",
  },
  {
    title: "loft",
    description: "un loft industriel avec beaucoup de caractère",
    price: "220$",
    image:
      "https://www.bhg.com/thmb/qV5RriBh_aiLlk3lcqLugT8iBC0=/750x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-669106120-73ac360d342c445e9c9e093d536be657.jpg",
  },
  {
    title: "cottage",
    description: "un cottage charmant à la campagne",
    image:
      "https://www.bhg.com/thmb/qV5RriBh_aiLlk3lcqLugT8iBC0=/750x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-669106120-73ac360d342c445e9c9e093d536be657.jpg",
  },
  {
    title: "résidence",
    description: "une résidence haut de gamme avec services",
    image:
      "https://www.bhg.com/thmb/PXqPd_v2lY4rDDxVAh0RGPZpRUw=/750x0/filters:no_upscale():max_bytes(150000):strip_icc()/220913_BHG_Tashima_7015037_Veal-Stucker_S01_V1_Exterior_preview2-82c3015704dd4dc58b9a69bd44bcdd33.jpg",

    price: "300$",
  },
  {
    title: "pavillon",
    description: "un pavillon familial dans un quartier calme",
    price: "250$",
    image:
      "https://www.bhg.com/thmb/DfBKnn4K-0roIPYOfddTvsS3A4k=/750x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-165603857-2d3b8d594d884981a630e3c4afceea93.jpg",
  },
  {
    title: "duplex",
    description: "un duplex élégant avec terrasse",
    price: "54$",
    image:
      "https://www.bhg.com/thmb/DfBKnn4K-0roIPYOfddTvsS3A4k=/750x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-165603857-2d3b8d594d884981a630e3c4afceea93.jpg",
  },
  {
    title: "triplex",
    description: "un triplex luxueux avec vue panoramique",
    image:
      "https://www.bhg.com/thmb/PXqPd_v2lY4rDDxVAh0RGPZpRUw=/750x0/filters:no_upscale():max_bytes(150000):strip_icc()/220913_BHG_Tashima_7015037_Veal-Stucker_S01_V1_Exterior_preview2-82c3015704dd4dc58b9a69bd44bcdd33.jpg",

    price: "500$",
  },
  {
    title: "penthouse",
    description: "un penthouse exclusif au dernier étage",
    price: "600$",
    image:
      "https://www.bhg.com/thmb/H9VV9JNnKl-H1faFXnPlQfNprYw=/1799x0/filters:no_upscale():strip_icc()/white-modern-house-curved-patio-archway-c0a4a3b3-aa51b24d14d0464ea15d36e05aa85ac9.jpg",
  },
  {
    title: "maisonette",
    description: "une maisonette pratique en ville",
    image:
      "https://www.bhg.com/thmb/PXqPd_v2lY4rDDxVAh0RGPZpRUw=/750x0/filters:no_upscale():max_bytes(150000):strip_icc()/220913_BHG_Tashima_7015037_Veal-Stucker_S01_V1_Exterior_preview2-82c3015704dd4dc58b9a69bd44bcdd33.jpg",

    price: "120$",
  },
  {
    title: "château",
    description: "un château majestueux avec histoire",
    image:
      "https://www.bhg.com/thmb/DfBKnn4K-0roIPYOfddTvsS3A4k=/750x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-165603857-2d3b8d594d884981a630e3c4afceea93.jpg",
    price: "1000$",
  },
  {
    title: "ferme",
    description: "une ferme rénovée avec terrain",
    price: "170$",
    image:
      "https://www.bhg.com/thmb/H9VV9JNnKl-H1faFXnPlQfNprYw=/1799x0/filters:no_upscale():strip_icc()/white-modern-house-curved-patio-archway-c0a4a3b3-aa51b24d14d0464ea15d36e05aa85ac9.jpg",
  },
  {
    title: "résidence secondaire",
    description: "une résidence secondaire pour les vacances",
    price: "350$",
    image:
      "https://www.bhg.com/thmb/DfBKnn4K-0roIPYOfddTvsS3A4k=/750x0/filters:no_upscale():max_bytes(150000):strip_icc()/GettyImages-165603857-2d3b8d594d884981a630e3c4afceea93.jpg",
  },
  {
    title: "habitation",
    description: "une habitation confortable et moderne",
    price: "130$",
    image:
      "https://www.bhg.com/thmb/H9VV9JNnKl-H1faFXnPlQfNprYw=/1799x0/filters:no_upscale():strip_icc()/white-modern-house-curved-patio-archway-c0a4a3b3-aa51b24d14d0464ea15d36e05aa85ac9.jpg",
  },
  {
    title: "logement",
    description: "un logement abordable et bien situé",
    price: "90$",
    image:
      "https://www.bhg.com/thmb/H9VV9JNnKl-H1faFXnPlQfNprYw=/1799x0/filters:no_upscale():strip_icc()/white-modern-house-curved-patio-archway-c0a4a3b3-aa51b24d14d0464ea15d36e05aa85ac9.jpg",
  },
];
function Accueil() {
  const [page, setPage] = useState(1);
  const itemperPage = 10;

  const totalPage = Math.ceil(items.length / itemperPage);

  const startIndex = (page - 1) * itemperPage;

  const endIndex = startIndex + itemperPage;
  const currentItems = items.slice(startIndex, endIndex);
  const handleChangePage = (event, value) => {
    setPage(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const theme = useTheme();
  return (
    <Box marginTop={"100px"}>
      <Grid container spacing={2}>
        {currentItems.map((item, index) => (
          <Grid
            sx={{
              display: "flex",
              justifyContent: "center",
              mt:2
            }}
            minHeight={160}
            size={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 3,
            }}
            key={index}
          >
            <Card sx={{ width: "100%" }}>
              <CardMedia
                sx={{ height: 140 }}
                image={item.image}
                title={item.title}
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  {item.title}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {item.description}
                </Typography>
              </CardContent>
              <CardActions>
                {item.price && (
                  <Typography
                    variant="subtitle1"
                    component={"div"}
                    sx={{
                      fontWeight: "bold",
                    }}
                  >
                    <Button
                      size="large"
                      sx={{
                        color:
                          theme.palette.mode === "dark"
                            ? theme.palette.grey[100]
                            : theme.palette.grey[900],
                      }}
                    >
                      {item.price}
                    </Button>
                    <Button
                      size="small"
                      sx={{
                        color:
                          theme.palette.mode === "dark"
                            ? theme.palette.grey[100]
                            : theme.palette.grey[900],
                      }}
                    >
                      Louer
                    </Button>
                  </Typography>
                )}
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box
        sx={{
          marginTop: "100px",
          display: "flex",
          justifyContent: "flex-end",
        }}
      >
        <Pagination
          count={totalPage}
          page={page}
          onChange={handleChangePage}
          color="primary.main"
        />
      </Box>
    </Box>
  );
}

export default Accueil;
