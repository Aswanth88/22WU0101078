import React from "react";
import { Container, Typography, Box } from "@mui/material";
import ShortenForm from "./components/ShortenForm";
import StatsList from "./components/StatsList";

export default function App() {
  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>URL Shortener — Frontend</Typography>
      <Box mt={2}>
        <ShortenForm />
      </Box>
      <Box mt={2}>
        <StatsList />
      </Box>
    </Container>
  );
}
