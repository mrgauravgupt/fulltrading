import { Box, Container, Typography } from '@mui/material';

const LoginPage = () => {
  return (
    <Container maxWidth="sm">
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Typography variant="h3" gutterBottom>
          FullTrading
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Login Page - Coming Soon
        </Typography>
      </Box>
    </Container>
  );
};

export default LoginPage;