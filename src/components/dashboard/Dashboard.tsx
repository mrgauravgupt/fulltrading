import { Box, Container, Typography } from '@mui/material';

const Dashboard = () => {
  return (
    <Container maxWidth="xl">
      <Box sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Dashboard - Coming Soon
        </Typography>
      </Box>
    </Container>
  );
};

export default Dashboard;