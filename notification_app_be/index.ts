import { Log } from '../logging_middleware/logger';

const API_URL = 'http://20.207.122.201/evaluation-service/notifications';

interface Notification {
  ID: string;
  Type: 'Placement' | 'Event' | 'Result';
  Message: string;
  Timestamp: string;
}

interface ApiResponse {
  notifications: Notification[];
}

const PRIORITY_WEIGHT = {
  Placement: 3,
  Event: 2,
  Result: 1,
};

async function fetchNotifications(): Promise<Notification[]> {
  await Log('frontend', 'info', 'api', 'Starting API request to fetch notifications');

  try {
    const response = await fetch(API_URL, {
      headers: {
        Authorization: `Bearer ${process.env.API_TOKEN || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJkaW5lc2h2YXJtYV91cHBhbGFwYXRpQHNybWFwLmVkdS5pbiIsImV4cCI6MTc3NzcwNDk0NCwiaWF0IjoxNzc3NzA0MDQ0LCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNWFkZGEwOTAtNTlhMC00NGMyLWJmNDAtMDk5ZGEyM2RlZDcwIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoidXBwYWxhcGF0aSBkaW5lc2ggdmFybWEiLCJzdWIiOiIxMjgzMjM1Yi0xODMzLTQ5NTktODI1Mi03NDFmYTFmMTA1OWMifSwiZW1haWwiOiJkaW5lc2h2YXJtYV91cHBhbGFwYXRpQHNybWFwLmVkdS5pbiIsIm5hbWUiOiJ1cHBhbGFwYXRpIGRpbmVzaCB2YXJtYSIsInJvbGxObyI6ImFwMjMxMTAwMTAzNDUiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiIxMjgzMjM1Yi0xODMzLTQ5NTktODI1Mi03NDFmYTFmMTA1OWMiLCJjbGllbnRTZWNyZXQiOiJxQm5TV0JjSFBRVEh6TmtmIn0.RU5MMIDI4ufJUNfpbxBLaqDCzK7wzTSndt43hc56lCo'}`,
      },
    });

    if (!response.ok) {
      await Log('frontend', 'error', 'api', `API request failed with status ${response.status}`);
      console.warn(`[WARNING] API returned ${response.status}. Using Mock Data for demonstration purposes...`);
      return getMockData();
    }

    const data: ApiResponse = await response.json() as ApiResponse;
    await Log('frontend', 'info', 'api', 'API request successful. Fetched notifications');
    return data.notifications;
  } catch (error) {
    await Log('frontend', 'error', 'api', `API request failed: ${(error as Error).message}`);
    console.error('Failed to fetch notifications, using mock data:', error);
    return getMockData();
  }
}

function getMockData(): Notification[] {
  return [
    { ID: '1', Type: 'Placement', Message: 'Google Hiring Drive', Timestamp: new Date(Date.now() - 1000).toISOString() },
    { ID: '2', Type: 'Event', Message: 'Tech Fest 2026', Timestamp: new Date(Date.now() - 5000).toISOString() },
    { ID: '3', Type: 'Result', Message: 'Mid-Sem Results Published', Timestamp: new Date(Date.now() - 10000).toISOString() },
    { ID: '4', Type: 'Placement', Message: 'Microsoft Interviews', Timestamp: new Date(Date.now() - 20000).toISOString() },
    { ID: '5', Type: 'Event', Message: 'Hackathon Registration Open', Timestamp: new Date(Date.now() - 30000).toISOString() },
    { ID: '6', Type: 'Result', Message: 'Lab Final Grades', Timestamp: new Date(Date.now() - 40000).toISOString() },
    { ID: '7', Type: 'Placement', Message: 'Amazon Internships', Timestamp: new Date(Date.now() - 50000).toISOString() },
    { ID: '8', Type: 'Event', Message: 'Alumni Meet', Timestamp: new Date(Date.now() - 60000).toISOString() },
    { ID: '9', Type: 'Result', Message: 'Quiz 2 Marks', Timestamp: new Date(Date.now() - 70000).toISOString() },
    { ID: '10', Type: 'Event', Message: 'Sports Day', Timestamp: new Date(Date.now() - 80000).toISOString() },
    { ID: '11', Type: 'Placement', Message: 'Meta Off-campus', Timestamp: new Date(Date.now() - 90000).toISOString() }, // Should be in top 10
    { ID: '12', Type: 'Result', Message: 'Assignment 1 grades', Timestamp: new Date(Date.now() - 100000).toISOString() }
  ];
}

async function processNotifications(notifications: Notification[]): Promise<Notification[]> {
  await Log('frontend', 'info', 'component', 'Executing sorting logic on notifications');

  const sorted = [...notifications].sort((a, b) => {
    // Sort by priority first
    const priorityA = PRIORITY_WEIGHT[a.Type];
    const priorityB = PRIORITY_WEIGHT[b.Type];

    if (priorityA !== priorityB) {
      return priorityB - priorityA; // Higher priority first
    }

    // If priorities are equal, sort by Timestamp (latest first)
    const timeA = new Date(a.Timestamp).getTime();
    const timeB = new Date(b.Timestamp).getTime();

    return timeB - timeA;
  });

  // Keep top 10
  return sorted.slice(0, 10);
}

async function main() {
  const notifications = await fetchNotifications();

  if (notifications.length > 0) {
    const top10 = await processNotifications(notifications);
    await Log('frontend', 'info', 'component', 'Final top 10 notifications output generated');

    console.log('\n--- TOP 10 PRIORITY NOTIFICATIONS ---');
    console.log(JSON.stringify(top10, null, 2));
  }
}

main();
