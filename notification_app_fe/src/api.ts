import { Log } from '../../logging_middleware/logger';
import type { FetchNotificationsParams, NotificationsResponse, Notification } from './types';

const API_URL = 'http://20.207.122.201/evaluation-service/notifications';
const BEARER_TOKEN = import.meta.env.VITE_API_TOKEN || 'DUMMY_TOKEN';

export const fetchNotificationsAPI = async (params: FetchNotificationsParams): Promise<Notification[]> => {
  await Log('frontend', 'info', 'api', `Starting API request to fetch notifications with params: ${JSON.stringify(params)}`);

  const url = new URL(API_URL);
  if (params.limit) url.searchParams.append('limit', params.limit.toString());
  if (params.page) url.searchParams.append('page', params.page.toString());
  if (params.notification_type) url.searchParams.append('notification_type', params.notification_type);

  try {
    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${BEARER_TOKEN}`,
      },
    });

    if (!response.ok) {
      await Log('frontend', 'error', 'api', `API request failed with status ${response.status}`);
      console.warn('Falling back to mock data due to API failure...');
      return getMockData(params);
    }

    const data: NotificationsResponse = await response.json();
    await Log('frontend', 'info', 'api', `API request successful. Fetched ${data.notifications.length} notifications`);
    return data.notifications;
  } catch (error) {
    await Log('frontend', 'error', 'api', `API request failed: ${(error as Error).message}`);
    console.error('Failed to fetch notifications, returning mock data:', error);
    return getMockData(params);
  }
};

function getMockData(params: FetchNotificationsParams): Notification[] {
  let mock: Notification[] = [
    { ID: '1', Type: 'Placement', Message: 'Google Hiring Drive', Timestamp: new Date(Date.now() - 1000).toISOString() },
    { ID: '2', Type: 'Event', Message: 'Tech Fest 2026', Timestamp: new Date(Date.now() - 5000).toISOString() },
    { ID: '3', Type: 'Result', Message: 'Mid-Sem Results Published', Timestamp: new Date(Date.now() - 10000).toISOString() },
    { ID: '4', Type: 'Placement', Message: 'Microsoft Interviews', Timestamp: new Date(Date.now() - 20000).toISOString() },
    { ID: '5', Type: 'Event', Message: 'Hackathon Registration Open', Timestamp: new Date(Date.now() - 30000).toISOString() },
    { ID: '6', Type: 'Result', Message: 'Lab Final Grades', Timestamp: new Date(Date.now() - 40000).toISOString() },
  ];

  if (params.notification_type && params.notification_type !== 'All' as any) {
    mock = mock.filter(m => m.Type === params.notification_type);
  }

  return mock;
}
