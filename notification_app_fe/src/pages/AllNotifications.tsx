import React, { useEffect, useState } from 'react';
import { 
  Box, Typography, CircularProgress, Alert, 
  FormControl, InputLabel, Select, MenuItem, Pagination, Stack
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import { NotificationCard } from '../components/NotificationCard';
import { fetchNotificationsAPI } from '../api';
import type { Notification, NotificationType } from '../types';

interface Props {
  viewedIds: Set<string>;
  onMarkViewed: (id: string) => void;
}

export const AllNotifications: React.FC<Props> = ({ viewedIds, onMarkViewed }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Filters & Pagination state
  const [typeFilter, setTypeFilter] = useState<NotificationType | 'All'>('All');
  const [page, setPage] = useState(1);
  const limit = 10;

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const params = {
          page,
          limit,
          ...(typeFilter !== 'All' && { notification_type: typeFilter })
        };
        const data = await fetchNotificationsAPI(params);
        setNotifications(data);
      } catch (err) {
        setError('Failed to load notifications.');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [page, typeFilter]);

  const handleTypeChange = (event: SelectChangeEvent) => {
    setTypeFilter(event.target.value as NotificationType | 'All');
    setPage(1); // Reset to page 1 on filter change
  };

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5">
          All Notifications
        </Typography>

        <FormControl sx={{ minWidth: 150 }} size="small">
          <InputLabel id="type-filter-label">Filter by Type</InputLabel>
          <Select
            labelId="type-filter-label"
            value={typeFilter}
            label="Filter by Type"
            onChange={handleTypeChange}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Placement">Placement</MenuItem>
            <MenuItem value="Event">Event</MenuItem>
            <MenuItem value="Result">Result</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}><CircularProgress /></Box>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : notifications.length === 0 ? (
        <Alert severity="info">No notifications found.</Alert>
      ) : (
        <>
          {notifications.map(notif => (
            <NotificationCard 
              key={notif.ID} 
              notification={notif} 
              isViewed={viewedIds.has(notif.ID)}
              onMarkViewed={onMarkViewed}
              isTopPriority={false}
            />
          ))}
          
          <Stack spacing={2} sx={{ mt: 4, alignItems: 'center' }}>
            <Pagination 
              count={5} // Assuming 5 pages for mock, real API might return total pages
              page={page} 
              onChange={handlePageChange} 
              color="primary" 
            />
          </Stack>
        </>
      )}
    </Box>
  );
};
