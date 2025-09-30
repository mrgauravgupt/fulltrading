import { useState } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  Button,
  Alert,
  CircularProgress,
  Divider,
  Stack,
  useTheme,
  alpha,
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  Security as SecurityIcon,
  Speed as SpeedIcon,
  ShowChart as ShowChartIcon,
} from '@mui/icons-material';

const LoginPage = () => {
  const theme = useTheme();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = () => {
    setLoading(true);
    setError(null);

    // Get API key from environment
    const apiKey = import.meta.env.VITE_ZERODHA_API_KEY;

    if (!apiKey || apiKey === 'your_api_key_here') {
      setError('Zerodha API key not configured. Please add it to your .env file.');
      setLoading(false);
      return;
    }

    // Construct Zerodha OAuth URL
    const redirectUri = import.meta.env.VITE_REDIRECT_URI || 'http://localhost:5173/callback';
    const zerodhaLoginUrl = `https://kite.zerodha.com/connect/login?api_key=${apiKey}&redirect_params=${encodeURIComponent(redirectUri)}`;

    // Redirect to Zerodha login
    // In Phase 1, this will open in the same window
    // In future phases, we'll implement WebView with URL monitoring
    window.location.href = zerodhaLoginUrl;
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.1)} 0%, ${alpha(theme.palette.secondary.main, 0.1)} 100%)`,
        display: 'flex',
        alignItems: 'center',
        py: 4,
      }}
    >
      <Container maxWidth="md">
        <Stack spacing={4}>
          {/* Header */}
          <Box textAlign="center">
            <Box
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 80,
                height: 80,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                mb: 2,
                boxShadow: `0 8px 24px ${alpha(theme.palette.primary.main, 0.3)}`,
              }}
            >
              <TrendingUpIcon sx={{ fontSize: 48, color: 'white' }} />
            </Box>
            <Typography
              variant="h2"
              component="h1"
              gutterBottom
              sx={{
                fontWeight: 700,
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              FullTrading
            </Typography>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              AI-Powered Zerodha Trading Platform
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Real-time market data • Smart analytics • Seamless trading
            </Typography>
          </Box>

          {/* Main Login Card */}
          <Paper
            elevation={8}
            sx={{
              p: 4,
              borderRadius: 3,
              background: 'white',
            }}
          >
            <Stack spacing={3}>
              {/* Error Alert */}
              {error && (
                <Alert severity="error" onClose={() => setError(null)}>
                  {error}
                </Alert>
              )}

              {/* Login Section */}
              <Box textAlign="center">
                <Typography variant="h5" gutterBottom fontWeight={600}>
                  Welcome Back
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Sign in with your Zerodha account to continue
                </Typography>

                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  onClick={handleLogin}
                  disabled={loading}
                  startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SecurityIcon />}
                  sx={{
                    py: 1.5,
                    fontSize: '1.1rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    borderRadius: 2,
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
                    boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.3)}`,
                    '&:hover': {
                      boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.4)}`,
                    },
                  }}
                >
                  {loading ? 'Connecting to Zerodha...' : 'Login with Zerodha'}
                </Button>
              </Box>

              <Divider>
                <Typography variant="caption" color="text.secondary">
                  Powered by Zerodha Kite Connect
                </Typography>
              </Divider>

              {/* Features */}
              <Stack spacing={2}>
                <Typography variant="subtitle2" color="text.secondary" textAlign="center">
                  Why FullTrading?
                </Typography>

                <Stack direction="row" spacing={2}>
                  <FeatureCard
                    icon={<ShowChartIcon />}
                    title="Real-Time Data"
                    description="Live market updates"
                  />
                  <FeatureCard
                    icon={<SpeedIcon />}
                    title="Lightning Fast"
                    description="Instant execution"
                  />
                  <FeatureCard
                    icon={<SecurityIcon />}
                    title="Secure"
                    description="Bank-grade security"
                  />
                </Stack>
              </Stack>
            </Stack>
          </Paper>

          {/* Footer */}
          <Box textAlign="center">
            <Typography variant="caption" color="text.secondary">
              By logging in, you agree to Zerodha's Terms of Service and Privacy Policy
            </Typography>
            <Typography variant="caption" display="block" color="text.secondary" sx={{ mt: 1 }}>
              FullTrading v0.1.0 • Phase 1 Development
            </Typography>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

// Feature Card Component
interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const FeatureCard = ({ icon, title, description }: FeatureCardProps) => {
  const theme = useTheme();

  return (
    <Paper
      elevation={0}
      sx={{
        flex: 1,
        p: 2,
        textAlign: 'center',
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 2,
        transition: 'all 0.3s ease',
        '&:hover': {
          borderColor: theme.palette.primary.main,
          boxShadow: `0 4px 12px ${alpha(theme.palette.primary.main, 0.1)}`,
          transform: 'translateY(-2px)',
        },
      }}
    >
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 48,
          height: 48,
          borderRadius: '50%',
          bgcolor: alpha(theme.palette.primary.main, 0.1),
          color: theme.palette.primary.main,
          mb: 1,
        }}
      >
        {icon}
      </Box>
      <Typography variant="subtitle2" fontWeight={600} gutterBottom>
        {title}
      </Typography>
      <Typography variant="caption" color="text.secondary">
        {description}
      </Typography>
    </Paper>
  );
};

export default LoginPage;