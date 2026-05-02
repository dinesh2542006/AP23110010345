import React, { useEffect, useState } from 'react';
import { Box, Typography, CircularProgress, Alert } from '@mui/material';
import { NotificationCard } from '../components/NotificationCard';
import { fetchNotificationsAPI } from '../api';
import type { Notification } from '../types';
import { getTop10Notifications } from '../utils/sorting';
import { Log } from '../../../logging_middleware/logger';

interface Props {
  viewedIds: Set<string>;
  onMarkViewed: (id: string) => void;
}

export const PriorityInbox: React.FC<Props> = ({ viewedIds, onMarkViewed }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        // Fetch without pagination to get all, then sort for top 10 globally.
        // In a real system, the backend would expose a /priority endpoint.
        const data = await fetchNotificationsAPI({});
        const top10 = getTop10Notifications(data);
        setNotifications(top10);
      } catch (err) {
        setError('Failed to load priority notifications.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Priority Inbox (Top 10)
      </Typography>
      <Typography variant="body2" color="text.secondary" paragraph>
        Showing the most important unread notifications based on priority (Placement &gt; Event &gt; Result) and recency.
      </Typography>

      {notifications.length === 0 ? (
        <Alert severity="info">No notifications found.</Alert>
      ) : (
        notifications.map(notif => (
          <NotificationCard 
            key={notif.ID} 
            notification={notif} 
            isViewed={viewedIds.has(notif.ID)}
            onMarkViewed={onMarkViewed}
            isTopPriority={true}
          />
        ))
      )}
    </Box>
  );
};
