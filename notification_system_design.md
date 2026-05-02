# Campus Notification System Design

## 1. Priority Logic
The priority of a notification is determined primarily by its `Type`. The system assigns numerical weights to ensure robust and easily modifiable priority levels.

**Weights:**
- **Placement**: `3` (Highest Priority - Career Opportunities)
- **Event**: `2` (Medium Priority - Campus Activities)
- **Result**: `1` (Lower Priority - Routine Academic Updates)

By assigning these weights, the sorting algorithm can easily evaluate any two notifications. If new notification types are introduced in the future, they can simply be added to the weight mapping without breaking the existing logic.

## 2. Sorting Approach
The system employs a two-tier sorting approach to ensure that the most important and recent notifications are highlighted:

1. **Primary Sort (Priority):** Notifications are first sorted in descending order of their priority weights. A `Placement` notification will always appear before an `Event` notification.
2. **Secondary Sort (Recency):** If two notifications share the exact same priority weight (e.g., two `Placement` notifications), the system falls back to sorting by `Timestamp` in descending order. The more recent notification is placed higher.

In the code, this is executed using a standard JavaScript `sort` function:
```typescript
const sorted = [...notifications].sort((a, b) => {
  const priorityA = PRIORITY_WEIGHT[a.Type];
  const priorityB = PRIORITY_WEIGHT[b.Type];

  if (priorityA !== priorityB) {
    return priorityB - priorityA; // Descending priority
  }
  // Descending time (most recent first)
  return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
});
```

## 3. Logging Design
The logging system acts as a reusable middleware function named `Log`.

**Design Principles:**
- **Reusability & Constrained Arguments:** The `Log` function utilizes TypeScript literal types (`stack`, `level`, `package`) to restrict inputs to predefined acceptable values (e.g., `stack` must be `"frontend"`). This prevents typos and enforces structured logging standards across the entire application.
- **Asynchronous Execution:** `Log` is an async function that sends POST requests to the `evaluation-service`. It is completely decoupled from UI rendering, ensuring logging doesn't block the main thread.
- **Fail-safe Mechanism:** If the logging endpoint fails (e.g., 401 Unauthorized or network error), the error is caught and printed locally to `console.error` without throwing an exception. This guarantees that application functionality is not degraded by logging failures.
- **Local Dev Support:** In development environments (`NODE_ENV !== "production"`), the middleware simultaneously outputs logs to the standard browser/node console for easy debugging.

## 4. State Management (Viewed Notifications)
In Stage 2, "Viewed" notifications are tracked purely in frontend state (`useState`) using a Javascript `Set` of notification IDs.
When a user clicks the "Mark as Viewed" button on a notification, its `ID` is added to the `Set`. The UI dynamically checks `viewedIds.has(notification.ID)` to conditionally alter the background color and icon. This avoids complex backend synchronizations and achieves the required "frontend state only" tracking.
