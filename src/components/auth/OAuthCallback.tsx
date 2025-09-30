import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Box,
  Container,
  Paper,
  Typography,
  CircularProgress,
  Alert,
  Stack,
  Button,
} from '@mui/material';
import {
  CheckCircle as CheckCircleIcon,
  Error as ErrorIcon,
} from '@mui/icons-material';
import { useAppDispatch } from '../../store/store';
import { setRequestToken } from '../../store/slices/authSlice';

const OAuthCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const [status, setStatus] = useState<'processing' | 'success' | 'error'>('processing');
  const [message, setMessage] = useState('Processing authentication...');

  useEffect(() => {
    const processCallback = async () => {
      try {
        // Extract request token from URL
        const requestToken = searchParams.get('request_token');
        const status = searchParams.get('status');

        // Check if user denied access
        if (status === 'denied' || !requestToken) {
          setStatus('error');
          setMessage('Authentication was denied or cancelled. Please try again.');
          return;
        }

        // Store request token in Redux
        dispatch(setRequestToken(requestToken));

        // Success
        setStatus('success');
        setMessage('Authentication successful! Redirecting to dashboard...');

        // Redirect to dashboard after 2 seconds
        setTimeout(() => {
          navigate('/dashboard', { replace: true });
        }, 2000);

      } catch (error) {
        console.error('OAuth callback error:', error);
        setStatus('error');
        setMessage('An error occurred during authentication. Please try again.');
      }
    };

    processCallback();
  }, [searchParams, dispatch, navigate]);

  const handleRetry = () => {
    navigate('/login', { replace: true });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'background.default',
      }}
    >
      <Container maxWidth="sm">
        <Paper
          elevation={3}
          sx={{
            p: 4,
            textAlign: 'center',
            borderRadius: 2,
          }}
        >
          <Stack spacing={3} alignItems="center">
            {/* Status Icon */}
            {status === 'processing' && (
              <CircularProgress size={64} thickness={4} />
            )}
            {status === 'success' && (
              <CheckCircleIcon
                sx={{
                  fontSize: 64,
                  color: 'success.main',
                }}
              />
            )}
            {status === 'error' && (
              <ErrorIcon
                sx={{
                  fontSize: 64,
                  color: 'error.main',
                }}
              />
            )}

            {/* Status Message */}
            <Box>
              <Typography variant="h5" gutterBottom fontWeight={600}>
                {status === 'processing' && 'Authenticating...'}
                {status === 'success' && 'Success!'}
                {status === 'error' && 'Authentication Failed'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {message}
              </Typography>
            </Box>

            {/* Alert */}
            {status === 'success' && (
              <Alert severity="success" sx={{ width: '100%' }}>
                You will be redirected to the dashboard shortly.
              </Alert>
            )}
            {status === 'error' && (
              <Alert severity="error" sx={{ width: '100%' }}>
                {message}
              </Alert>
            )}

            {/* Retry Button */}
            {status === 'error' && (
              <Button
                variant="contained"
                onClick={handleRetry}
                sx={{ mt: 2 }}
              >
                Return to Login
              </Button>
            )}

            {/* Debug Info (only in development) */}
            {import.meta.env.DEV && (
              <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.100', borderRadius: 1, width: '100%' }}>
                <Typography variant="caption" color="text.secondary" component="div">
                  <strong>Debug Info:</strong>
                </Typography>
                <Typography variant="caption" color="text.secondary" component="div">
                  Request Token: {searchParams.get('request_token') || 'N/A'}
                </Typography>
                <Typography variant="caption" color="text.secondary" component="div">
                  Status: {searchParams.get('status') || 'N/A'}
                </Typography>
              </Box>
            )}
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
};

export default OAuthCallback;