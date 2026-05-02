import type { Notification } from '../types';

const PRIORITY_WEIGHT = {
  Placement: 3,
  Event: 2,
  Result: 1,
};

export const getTop10Notifications = (notifications: Notification[]): Notification[] => {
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

  return sorted.slice(0, 10);
};
