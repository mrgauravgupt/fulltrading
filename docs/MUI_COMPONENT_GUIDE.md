# 🎨 Material UI Component Quick Reference Guide

> A comprehensive guide to Material UI v5 components used in the AI Trading Platform

---

## 📋 Table of Contents

1. [Layout Components](#layout-components)
2. [Input Components](#input-components)
3. [Data Display Components](#data-display-components)
4. [Feedback Components](#feedback-components)
5. [Navigation Components](#navigation-components)
6. [Surfaces Components](#surfaces-components)
7. [Theme & Styling](#theme--styling)
8. [Best Practices](#best-practices)

---

## 🏗 Layout Components

### Container
Centers content with responsive max-width.

```tsx
import { Container } from '@mui/material';

<Container maxWidth="lg">
  {/* Content */}
</Container>

// maxWidth options: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false
```

### Grid
Responsive grid layout system.

```tsx
import { Grid } from '@mui/material';

<Grid container spacing={3}>
  <Grid item xs={12} sm={6} md={4}>
    {/* Item 1 */}
  </Grid>
  <Grid item xs={12} sm={6} md={4}>
    {/* Item 2 */}
  </Grid>
</Grid>

// xs, sm, md, lg, xl: 1-12 columns
// spacing: 0-10 (multiplied by 8px)
```

### Box
Flexible container with sx prop for styling.

```tsx
import { Box } from '@mui/material';

<Box
  sx={{
    display: 'flex',
    flexDirection: 'column',
    gap: 2,
    p: 3,
    bgcolor: 'background.paper',
    borderRadius: 2,
  }}
>
  {/* Content */}
</Box>

// Spacing: p (padding), m (margin), gap
// Values: 0-10 (multiplied by 8px)
```

### Stack
Vertical or horizontal stack with spacing.

```tsx
import { Stack } from '@mui/material';

<Stack direction="row" spacing={2} alignItems="center">
  <Button>Button 1</Button>
  <Button>Button 2</Button>
</Stack>

// direction: 'row' | 'column' | 'row-reverse' | 'column-reverse'
// spacing: 0-10
```

---

## 📝 Input Components

### TextField
Standard text input field.

```tsx
import { TextField } from '@mui/material';

<TextField
  label="API Key"
  variant="outlined"
  fullWidth
  required
  value={apiKey}
  onChange={(e) => setApiKey(e.target.value)}
  error={!!error}
  helperText={error}
  InputProps={{
    startAdornment: <InputAdornment position="start">🔑</InputAdornment>,
  }}
/>

// variant: 'outlined' | 'filled' | 'standard'
// type: 'text' | 'password' | 'email' | 'number' | etc.
```

### Button
Action buttons with variants.

```tsx
import { Button } from '@mui/material';

// Primary button
<Button variant="contained" color="primary" onClick={handleClick}>
  Login
</Button>

// Secondary button
<Button variant="outlined" color="primary">
  Cancel
</Button>

// Text button
<Button variant="text">
  Learn More
</Button>

// With icon
<Button variant="contained" startIcon={<LoginIcon />}>
  Login
</Button>

// Loading state
<Button variant="contained" disabled={loading}>
  {loading ? <CircularProgress size={24} /> : 'Submit'}
</Button>

// variant: 'contained' | 'outlined' | 'text'
// color: 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning'
// size: 'small' | 'medium' | 'large'
```

### IconButton
Compact button with icon only.

```tsx
import { IconButton } from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';

<IconButton onClick={togglePasswordVisibility} edge="end">
  {showPassword ? <VisibilityOff /> : <Visibility />}
</IconButton>

// size: 'small' | 'medium' | 'large'
// color: 'default' | 'primary' | 'secondary' | etc.
```

### Checkbox
Checkbox with label.

```tsx
import { Checkbox, FormControlLabel } from '@mui/material';

<FormControlLabel
  control={
    <Checkbox
      checked={rememberMe}
      onChange={(e) => setRememberMe(e.target.checked)}
      color="primary"
    />
  }
  label="Remember my credentials"
/>
```

### Switch
Toggle switch.

```tsx
import { Switch, FormControlLabel } from '@mui/material';

<FormControlLabel
  control={
    <Switch
      checked={autoMode}
      onChange={(e) => setAutoMode(e.target.checked)}
      color="primary"
    />
  }
  label="Auto Trading Mode"
/>
```

### Select
Dropdown selection.

```tsx
import { Select, MenuItem, FormControl, InputLabel } from '@mui/material';

<FormControl fullWidth>
  <InputLabel>Strategy</InputLabel>
  <Select
    value={strategy}
    label="Strategy"
    onChange={(e) => setStrategy(e.target.value)}
  >
    <MenuItem value="conservative">Conservative</MenuItem>
    <MenuItem value="moderate">Moderate</MenuItem>
    <MenuItem value="aggressive">Aggressive</MenuItem>
  </Select>
</FormControl>
```

### Slider
Range slider for numeric input.

```tsx
import { Slider, Typography } from '@mui/material';

<Box>
  <Typography gutterBottom>Risk Tolerance</Typography>
  <Slider
    value={risk}
    onChange={(e, value) => setRisk(value)}
    min={0}
    max={100}
    step={10}
    marks
    valueLabelDisplay="auto"
  />
</Box>
```

---

## 📊 Data Display Components

### Typography
Text elements with variants.

```tsx
import { Typography } from '@mui/material';

<Typography variant="h1">Main Heading</Typography>
<Typography variant="h2">Sub Heading</Typography>
<Typography variant="body1">Body text</Typography>
<Typography variant="body2">Secondary text</Typography>
<Typography variant="caption">Caption text</Typography>

// variant: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 
//          'body1' | 'body2' | 'caption' | 'button' | 'overline'
// color: 'primary' | 'secondary' | 'error' | 'warning' | 'info' | 'success'
// align: 'left' | 'center' | 'right' | 'justify'
```

### Chip
Compact status indicators.

```tsx
import { Chip } from '@mui/material';
import { CheckCircle, Cancel } from '@mui/icons-material';

// Basic chip
<Chip label="Active" color="success" />

// With icon
<Chip
  label="Completed"
  color="success"
  icon={<CheckCircle />}
/>

// Clickable chip
<Chip
  label="Filter"
  onClick={handleClick}
  onDelete={handleDelete}
/>

// variant: 'filled' | 'outlined'
// color: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'
// size: 'small' | 'medium'
```

### Avatar
User profile image or initials.

```tsx
import { Avatar } from '@mui/material';

// With image
<Avatar src="/user.jpg" alt="User Name" />

// With initials
<Avatar>UN</Avatar>

// With icon
<Avatar>
  <PersonIcon />
</Avatar>

// size via sx prop
<Avatar sx={{ width: 56, height: 56 }}>UN</Avatar>
```

### Badge
Notification badge.

```tsx
import { Badge, IconButton } from '@mui/material';
import { Notifications } from '@mui/icons-material';

<Badge badgeContent={4} color="error">
  <IconButton>
    <Notifications />
  </IconButton>
</Badge>

// badgeContent: number | string
// color: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'
```

### Tooltip
Hover tooltip.

```tsx
import { Tooltip, IconButton } from '@mui/material';

<Tooltip title="Refresh data" arrow>
  <IconButton>
    <RefreshIcon />
  </IconButton>
</Tooltip>

// placement: 'top' | 'bottom' | 'left' | 'right' | etc.
```

### Table (Basic)
Simple data table.

```tsx
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';

<TableContainer component={Paper}>
  <Table>
    <TableHead>
      <TableRow>
        <TableCell>Symbol</TableCell>
        <TableCell>Price</TableCell>
        <TableCell>Change</TableCell>
      </TableRow>
    </TableHead>
    <TableBody>
      <TableRow>
        <TableCell>NIFTY</TableCell>
        <TableCell>19,850.75</TableCell>
        <TableCell>+125.30</TableCell>
      </TableRow>
    </TableBody>
  </Table>
</TableContainer>
```

### DataGrid (MUI X)
Advanced data grid with sorting, filtering, pagination.

```tsx
import { DataGrid, GridColDef } from '@mui/x-data-grid';

const columns: GridColDef[] = [
  { field: 'id', headerName: 'ID', width: 90 },
  { field: 'symbol', headerName: 'Symbol', width: 150 },
  { field: 'price', headerName: 'Price', width: 110, type: 'number' },
];

<DataGrid
  rows={rows}
  columns={columns}
  pageSize={10}
  checkboxSelection
  disableSelectionOnClick
/>

// Note: Requires @mui/x-data-grid package
```

---

## 💬 Feedback Components

### Alert
Informational messages.

```tsx
import { Alert, AlertTitle } from '@mui/material';

<Alert severity="success">
  <AlertTitle>Success</AlertTitle>
  Login successful!
</Alert>

<Alert severity="error">Invalid credentials</Alert>
<Alert severity="warning">Session expiring soon</Alert>
<Alert severity="info">Market is closed</Alert>

// severity: 'error' | 'warning' | 'info' | 'success'
// variant: 'filled' | 'outlined' | 'standard'
```

### Snackbar
Toast notifications.

```tsx
import { Snackbar, Alert } from '@mui/material';

<Snackbar
  open={open}
  autoHideDuration={6000}
  onClose={handleClose}
  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
>
  <Alert onClose={handleClose} severity="success">
    Order placed successfully!
  </Alert>
</Snackbar>

// anchorOrigin: { vertical: 'top' | 'bottom', horizontal: 'left' | 'center' | 'right' }
```

### CircularProgress
Loading spinner.

```tsx
import { CircularProgress, Box } from '@mui/material';

// Centered spinner
<Box display="flex" justifyContent="center" alignItems="center" minHeight="200px">
  <CircularProgress />
</Box>

// With custom size and color
<CircularProgress size={60} color="primary" />

// Determinate progress
<CircularProgress variant="determinate" value={75} />
```

### LinearProgress
Linear progress bar.

```tsx
import { LinearProgress } from '@mui/material';

// Indeterminate
<LinearProgress />

// Determinate
<LinearProgress variant="determinate" value={50} />

// Buffer
<LinearProgress variant="buffer" value={60} valueBuffer={80} />

// color: 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning'
```

### Skeleton
Loading placeholder.

```tsx
import { Skeleton } from '@mui/material';

// Text skeleton
<Skeleton variant="text" width={210} />

// Circular skeleton
<Skeleton variant="circular" width={40} height={40} />

// Rectangular skeleton
<Skeleton variant="rectangular" width={210} height={118} />

// With animation
<Skeleton animation="wave" />
<Skeleton animation="pulse" />
```

### Dialog
Modal dialog.

```tsx
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';

<Dialog open={open} onClose={handleClose}>
  <DialogTitle>Confirm Order</DialogTitle>
  <DialogContent>
    <DialogContentText>
      Are you sure you want to place this order?
    </DialogContentText>
  </DialogContent>
  <DialogActions>
    <Button onClick={handleClose}>Cancel</Button>
    <Button onClick={handleConfirm} variant="contained">
      Confirm
    </Button>
  </DialogActions>
</Dialog>

// fullScreen: boolean (for mobile)
// maxWidth: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | false
```

---

## 🧭 Navigation Components

### AppBar
Top navigation bar.

```tsx
import { AppBar, Toolbar, Typography, IconButton } from '@mui/material';
import { Menu as MenuIcon } from '@mui/icons-material';

<AppBar position="fixed">
  <Toolbar>
    <IconButton
      edge="start"
      color="inherit"
      onClick={handleDrawerToggle}
    >
      <MenuIcon />
    </IconButton>
    <Typography variant="h6" sx={{ flexGrow: 1 }}>
      AI Trading Platform
    </Typography>
    <IconButton color="inherit">
      <NotificationsIcon />
    </IconButton>
  </Toolbar>
</AppBar>

// position: 'fixed' | 'absolute' | 'sticky' | 'static' | 'relative'
// color: 'default' | 'primary' | 'secondary' | 'transparent'
```

### Drawer
Side navigation drawer.

```tsx
import { Drawer, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { Dashboard, ShowChart, Settings } from '@mui/icons-material';

<Drawer
  anchor="left"
  open={open}
  onClose={handleClose}
  variant="temporary" // or 'permanent' | 'persistent'
>
  <List>
    <ListItem disablePadding>
      <ListItemButton onClick={() => navigate('/dashboard')}>
        <ListItemIcon>
          <Dashboard />
        </ListItemIcon>
        <ListItemText primary="Dashboard" />
      </ListItemButton>
    </ListItem>
    <ListItem disablePadding>
      <ListItemButton onClick={() => navigate('/trading')}>
        <ListItemIcon>
          <ShowChart />
        </ListItemIcon>
        <ListItemText primary="Trading" />
      </ListItemButton>
    </ListItem>
  </List>
</Drawer>

// anchor: 'left' | 'right' | 'top' | 'bottom'
// variant: 'permanent' | 'persistent' | 'temporary'
```

### Tabs
Tab navigation.

```tsx
import { Tabs, Tab, Box } from '@mui/material';

<Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
  <Tabs value={value} onChange={handleChange}>
    <Tab label="Market" />
    <Tab label="Orders" />
    <Tab label="Positions" />
  </Tabs>
</Box>

// orientation: 'horizontal' | 'vertical'
// variant: 'standard' | 'scrollable' | 'fullWidth'
```

### BottomNavigation
Bottom navigation bar (mobile).

```tsx
import { BottomNavigation, BottomNavigationAction } from '@mui/material';
import { Home, ShowChart, Person } from '@mui/icons-material';

<BottomNavigation value={value} onChange={handleChange}>
  <BottomNavigationAction label="Home" icon={<Home />} />
  <BottomNavigationAction label="Trading" icon={<ShowChart />} />
  <BottomNavigationAction label="Profile" icon={<Person />} />
</BottomNavigation>
```

### Breadcrumbs
Navigation breadcrumbs.

```tsx
import { Breadcrumbs, Link, Typography } from '@mui/material';

<Breadcrumbs>
  <Link underline="hover" color="inherit" href="/">
    Home
  </Link>
  <Link underline="hover" color="inherit" href="/trading">
    Trading
  </Link>
  <Typography color="text.primary">Orders</Typography>
</Breadcrumbs>
```

---

## 🎴 Surfaces Components

### Card
Content container with elevation.

```tsx
import { Card, CardContent, CardActions, CardHeader, Button } from '@mui/material';

<Card elevation={3}>
  <CardHeader
    title="NIFTY 50"
    subheader="NSE Index"
  />
  <CardContent>
    <Typography variant="h4">19,850.75</Typography>
    <Typography color="success.main">+125.30 (+0.63%)</Typography>
  </CardContent>
  <CardActions>
    <Button size="small">View Details</Button>
  </CardActions>
</Card>

// elevation: 0-24
// variant: 'elevation' | 'outlined'
```

### Paper
Basic surface container.

```tsx
import { Paper } from '@mui/material';

<Paper elevation={2} sx={{ p: 3 }}>
  {/* Content */}
</Paper>

// elevation: 0-24
// variant: 'elevation' | 'outlined'
```

### Accordion
Expandable panel.

```tsx
import { Accordion, AccordionSummary, AccordionDetails, Typography } from '@mui/material';
import { ExpandMore } from '@mui/icons-material';

<Accordion>
  <AccordionSummary expandIcon={<ExpandMore />}>
    <Typography>Advanced Settings</Typography>
  </AccordionSummary>
  <AccordionDetails>
    <Typography>
      Detailed settings content here...
    </Typography>
  </AccordionDetails>
</Accordion>
```

### Divider
Visual separator.

```tsx
import { Divider } from '@mui/material';

<Divider />

// With text
<Divider>OR</Divider>

// orientation: 'horizontal' | 'vertical'
// variant: 'fullWidth' | 'inset' | 'middle'
```

---

## 🎨 Theme & Styling

### Theme Provider
Wrap app with theme.

```tsx
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", sans-serif',
  },
  shape: {
    borderRadius: 12,
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {/* Your app */}
    </ThemeProvider>
  );
}
```

### sx Prop
Inline styling with theme access.

```tsx
<Box
  sx={{
    // Spacing
    p: 2,           // padding: theme.spacing(2)
    m: 1,           // margin: theme.spacing(1)
    px: 3,          // paddingX (left + right)
    py: 2,          // paddingY (top + bottom)
    
    // Colors
    bgcolor: 'primary.main',
    color: 'text.primary',
    
    // Layout
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
    
    // Sizing
    width: '100%',
    maxWidth: 600,
    height: 400,
    
    // Border
    border: 1,
    borderColor: 'divider',
    borderRadius: 2,
    
    // Shadow
    boxShadow: 3,
    
    // Responsive
    width: { xs: '100%', sm: '80%', md: '60%' },
  }}
>
  {/* Content */}
</Box>
```

### Styled Components
Create custom styled components.

```tsx
import { styled } from '@mui/material/styles';
import { Button } from '@mui/material';

const GradientButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
  border: 0,
  borderRadius: 3,
  boxShadow: '0 3px 5px 2px rgba(255, 105, 135, .3)',
  color: 'white',
  height: 48,
  padding: '0 30px',
  '&:hover': {
    background: 'linear-gradient(45deg, #FE8B8B 30%, #FFAE53 90%)',
  },
}));

<GradientButton>Styled Button</GradientButton>
```

### useTheme Hook
Access theme in components.

```tsx
import { useTheme } from '@mui/material/styles';

function MyComponent() {
  const theme = useTheme();
  
  return (
    <div style={{ color: theme.palette.primary.main }}>
      Themed content
    </div>
  );
}
```

### Responsive Design
Use breakpoints for responsive styling.

```tsx
import { useMediaQuery, useTheme } from '@mui/material';

function MyComponent() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  
  return (
    <Box>
      {isMobile && <MobileView />}
      {isTablet && <TabletView />}
      {isDesktop && <DesktopView />}
    </Box>
  );
}
```

---

## ✅ Best Practices

### 1. Component Organization
```tsx
// ✅ Good: Organized imports
import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
} from '@mui/material';
import { TrendingUp } from '@mui/icons-material';

// ❌ Bad: Individual imports
import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
// ... etc
```

### 2. Use sx Prop for One-off Styles
```tsx
// ✅ Good: sx prop for simple styling
<Button sx={{ mt: 2, px: 4 }}>
  Submit
</Button>

// ❌ Bad: Inline styles
<Button style={{ marginTop: '16px', paddingLeft: '32px', paddingRight: '32px' }}>
  Submit
</Button>
```

### 3. Use Styled Components for Reusable Styles
```tsx
// ✅ Good: Styled component for reuse
const StyledCard = styled(Card)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.shape.borderRadius * 2,
}));

// Use multiple times
<StyledCard>Content 1</StyledCard>
<StyledCard>Content 2</StyledCard>
```

### 4. Leverage Theme Values
```tsx
// ✅ Good: Use theme values
<Box sx={{ p: 2, bgcolor: 'primary.main' }}>

// ❌ Bad: Hardcoded values
<Box sx={{ padding: '16px', backgroundColor: '#1976d2' }}>
```

### 5. Responsive Design
```tsx
// ✅ Good: Responsive with breakpoints
<Grid container spacing={{ xs: 2, md: 3 }}>
  <Grid item xs={12} md={6}>
    <Card />
  </Grid>
</Grid>

// ✅ Good: Conditional rendering
const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
{isMobile ? <MobileMenu /> : <DesktopMenu />}
```

### 6. Accessibility
```tsx
// ✅ Good: Accessible button
<IconButton aria-label="delete" onClick={handleDelete}>
  <DeleteIcon />
</IconButton>

// ✅ Good: Form labels
<TextField
  label="Email"
  id="email-input"
  aria-describedby="email-helper-text"
/>
```

### 7. Performance
```tsx
// ✅ Good: Memoize expensive components
const MarketCard = React.memo(({ data }) => (
  <Card>
    <CardContent>
      <Typography>{data.price}</Typography>
    </CardContent>
  </Card>
));

// ✅ Good: Lazy load heavy components
const TradingChart = React.lazy(() => import('./TradingChart'));
```

### 8. Error Handling
```tsx
// ✅ Good: Show error states
{error && (
  <Alert severity="error" sx={{ mb: 2 }}>
    {error.message}
  </Alert>
)}

// ✅ Good: Loading states
{loading ? (
  <Skeleton variant="rectangular" height={200} />
) : (
  <Card>{content}</Card>
)}
```

---

## 🎯 Common Patterns

### Login Form
```tsx
<Container maxWidth="sm">
  <Card sx={{ mt: 8, p: 4 }}>
    <Typography variant="h4" align="center" gutterBottom>
      Login
    </Typography>
    <Box component="form" onSubmit={handleSubmit}>
      <TextField
        fullWidth
        label="API Key"
        margin="normal"
        required
      />
      <TextField
        fullWidth
        label="API Secret"
        type="password"
        margin="normal"
        required
      />
      <Button
        fullWidth
        variant="contained"
        type="submit"
        sx={{ mt: 3 }}
      >
        Login
      </Button>
    </Box>
  </Card>
</Container>
```

### Dashboard Layout
```tsx
<Box sx={{ display: 'flex' }}>
  <AppBar position="fixed">
    <Toolbar>
      <Typography variant="h6">Dashboard</Typography>
    </Toolbar>
  </AppBar>
  <Drawer variant="permanent">
    <List>
      {/* Navigation items */}
    </List>
  </Drawer>
  <Box component="main" sx={{ flexGrow: 1, p: 3, mt: 8 }}>
    <Grid container spacing={3}>
      <Grid item xs={12} md={6}>
        <Card>{/* Content */}</Card>
      </Grid>
    </Grid>
  </Box>
</Box>
```

### Data Card
```tsx
<Card>
  <CardHeader
    title="NIFTY 50"
    action={
      <IconButton>
        <RefreshIcon />
      </IconButton>
    }
  />
  <CardContent>
    <Typography variant="h3">19,850.75</Typography>
    <Chip
      label="+0.63%"
      color="success"
      size="small"
      icon={<TrendingUp />}
    />
  </CardContent>
</Card>
```

---

## 📚 Resources

- [Material UI Documentation](https://mui.com/)
- [Material UI Examples](https://mui.com/material-ui/getting-started/templates/)
- [Material Design Guidelines](https://material.io/design)
- [MUI Icons](https://mui.com/material-ui/material-icons/)

---

*Happy coding with Material UI! 🎨*