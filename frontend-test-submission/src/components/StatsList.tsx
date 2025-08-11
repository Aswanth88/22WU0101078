import React, { useEffect, useState } from "react";
import { Card, CardContent, Typography, List, ListItem, ListItemText } from "@mui/material";

interface Stat {
  name: string;
  value: number | string;
}

const StatsList: React.FC = () => {
  const [stats, setStats] = useState<Stat[]>([]);

  useEffect(() => {
    // Replace URL with your backend stats endpoint
    fetch("http://localhost:3000/api/stats")
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error("Failed to fetch stats:", err));
  }, []);

  return (
    <Card sx={{ maxWidth: 400, margin: "20px auto" }}>
      <CardContent>
        <Typography variant="h5" gutterBottom>
          System Stats
        </Typography>
        <List>
          {stats.map((stat, idx) => (
            <ListItem key={idx}>
              <ListItemText primary={stat.name} secondary={String(stat.value)} />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export default StatsList;
