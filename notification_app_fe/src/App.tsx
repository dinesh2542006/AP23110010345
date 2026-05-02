import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  AppBar, Toolbar, Typography, Container, Box, Tabs, Tab, CssBaseline, ThemeProvider, createTheme 
} from '@mui/material';
import NotificationsIcon from '@mui/icons-material/Notifications';

import { PriorityInbox } from './pages/PriorityInbox';
import { AllNotifications } from './pages/AllNotifications';
import { Log } from '../../logging_middleware/logger';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
    background: {
      default: '#f5f5f5',
    }
  },
});

function Navigation() {
  const location = useLocation();
  const currentTab = location.pathname === '/' ? 0 : 1;

  useEffect(() => {
    Log('frontend', 'info', 'page', `Page loaded: ${location.pathname}`);
  }, [location]);

  return (
    <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
      <Tabs value={currentTab} aria-label="navigation tabs">
        <Tab label="Priority Inbox" component={Link} to="/" />
        <Tab label="All Notifications" component={Link} to="/all" />
      </Tabs>
    </Box>
  );
}

export default function App() {
  // Global state for viewed notifications (Frontend state only)
  const [viewedIds, setViewedIds] = useState<Set<string>>(new Set());

  const handleMarkViewed = (id: string) => {
    setViewedIds(prev => {
      const newSet = new Set(prev);
      newSet.add(id);
      return newSet;
    });
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppBar position="static" color="primary" elevation={1}>
          <Toolbar>
            <NotificationsIcon sx={{ mr: 2 }} />
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              Campus Notification System
            </Typography>
          </Toolbar>
        </AppBar>
        
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
          <Navigation />
          
          <Routes>
            <Route 
              path="/" 
              element={<PriorityInbox viewedIds={viewedIds} onMarkViewed={handleMarkViewed} />} 
            />
            <Route 
              path="/all" 
              element={<AllNotifications viewedIds={viewedIds} onMarkViewed={handleMarkViewed} />} 
            />
          </Routes>
        </Container>
      </Router>
    </ThemeProvider>
  );
}
