import React, { useEffect } from 'react';
import { Card, CardContent, Typography, Chip, Box, IconButton } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CircleIcon from '@mui/icons-material/Circle';
import type { Notification } from '../types';
import { Log } from '../../../logging_middleware/logger';

interface Props {
  notification: Notification;
  isViewed: boolean;
  onMarkViewed: (id: string) => void;
  isTopPriority?: boolean;
}

export const NotificationCard: React.FC<Props> = ({ notification, isViewed, onMarkViewed, isTopPriority }) => {
  const getColorForType = (type: string) => {
    switch (type) {
      case 'Placement':
        return 'success';
      case 'Event':
        return 'primary';
      case 'Result':
        return 'warning';
      default:
        return 'default';
    }
  };

  const handleView = async () => {
    if (!isViewed) {
      onMarkViewed(notification.ID);
      await Log('frontend', 'info', 'component', `Notification ${notification.ID} marked as viewed`);
    }
  };

  return (
    <Card 
      variant="outlined" 
      sx={{ 
        mb: 2, 
        borderColor: isTopPriority ? 'primary.main' : 'divider',
        borderWidth: isTopPriority ? 2 : 1,
        bgcolor: isViewed ? 'background.paper' : 'action.hover',
        transition: '0.3s',
        '&:hover': {
          boxShadow: 3
        }
      }}
    >
      <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {!isViewed && <CircleIcon color="error" sx={{ fontSize: 12 }} />}
            <Chip 
              label={notification.Type} 
              size="small" 
              color={getColorForType(notification.Type) as any} 
            />
            {isTopPriority && (
              <Chip label="Top Priority" size="small" color="secondary" variant="outlined" />
            )}
          </Box>
          <Typography variant="h6" component="div">
            {notification.Message}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {new Date(notification.Timestamp).toLocaleString()}
          </Typography>
        </Box>
        
        <Box>
          <IconButton 
            color={isViewed ? 'default' : 'primary'} 
            onClick={handleView}
            title={isViewed ? "Viewed" : "Mark as viewed"}
          >
            <CheckCircleIcon color={isViewed ? "disabled" : "primary"} />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
};
