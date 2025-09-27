import { List, Box, ListItem, ListItemText, Typography } from "@mui/material";
import React from "react";
const items = [
  {
    name: "lLorem ipsum, dolor sit amet consectetur adipisicing elit. Obcaecati, natus.",
  },
  {
    name: "lLorem ipsum, dolor sit amet consectetur adipisicing elit. Obcaecati, natus.",
  },
  {
    name: "lLorem ipsum, dolor sit amet consectetur adipisicing elit. Obcaecati, natus.",
  },
  {
    name: "lLorem ipsum, dolor sit amet consectetur adipisicing elit. Obcaecati, natus.",
  },
  {
    name: "lLorem ipsum, dolor sit amet consectetur adipisicing elit. Obcaecati, natus.",
  },
  {
    name: "lLorem ipsum, dolor sit amet consectetur adipisicing elit. Obcaecati, natus.",
  },
  {
    name: "lLorem ipsum, dolor sit amet consectetur adipisicing elit. Obcaecati, natus.",
  },
  {
    name: "lLorem ipsum, dolor sit amet consectetur adipisicing elit. Obcaecati, natus.",
  },
  {
    name: "lLorem ipsum, dolor sit amet consectetur adipisicing elit. Obcaecati, natus.",
  },
];
function ListRealisation() {
  return (
    <Box
      sx={{
        mt: 10,
        display: "flex",
        alignItems: "center",
        flexDirection: { xs: "column", md: "row" },
        gap: 2,
        justifyContent: { xs: "flex-start", md: "space-between" },
      }}
    >
      <Typography variant="h2" component="h2" gutterBottom>
        Les réalisations
      </Typography>
      <List
        sx={{
          listStyle: "disc",
          pl: 2,
          "& li": {
            display: "list-item",
          },
          "& li::marker": {
            color: "#0606CF",
            fontSize: "20px",
          },
        }}
      >
        {items.map((item) => (
          <ListItem key={item.name} sx={{ width: "auto", p: 0, mb: 1 }}>
            <ListItemText primary={item.name} />
          </ListItem>
        ))}
      </List>
    </Box>
  );
}

export default ListRealisation;
