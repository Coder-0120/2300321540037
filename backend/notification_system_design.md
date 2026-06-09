# Notification System Design

## Stage 1 - Notification System Design

### Features Required

The notification system should support:

--> Get all notifications
--> Get unread notifications
--> Get unread count
--> Mark notification as read
--> Mark all notifications as read
--> Delete notification
--> Real-time notifications

### APIs

#### Get Notifications

GET /api/v1/notifications

Query Parameters:

--> page
--> limit
-->status
--> type

#### Get Notification By ID

GET /api/v1/notifications/:id

#### Get Unread Count

GET /api/v1/notifications/unread-count

#### Mark Notification Read

PATCH /api/v1/notifications/:id/read

#### Mark All Read

PATCH /api/v1/notifications/read-all

#### Delete Notification

DELETE /api/v1/notifications/:id

### Headers

Authorization: Bearer JWT_TOKEN

Content-Type: application/json

### Notification Schema

```json
{
  "id": "uuid",
  "userId": "uuid",
  "title": "Placement Notification",
  "message": "Adobe Hiring",
  "type": "PLACEMENT",
  "isRead": false,
  "createdAt": "timestamp"
}
```

### Real Time Notifications

For real-time notifications, I would use WebSockets. After login, the user will establish a WebSocket connection and receive notifications instantly without refreshing the page.

---

## Stage 2 - Storage Design

### Database Choice

I would use PostgreSQL because it provides strong consistency, supports indexing, and is suitable for handling large notification data.

### Tables

#### Users

--> id
--> name
--> email

#### Notifications

--> id
--> user_id
--> title
--> message
--> type
--> is_read
--> created_at

### Indexing

```sql
CREATE INDEX idx_user_read_created
ON notifications(user_id, is_read, created_at DESC);
```

### Scaling

As the number of notifications increases, performance may decrease. To handle this:

--> Use indexing
--> Use Redis cache
--> Use read replicas
--> Archive old notifications

---

## Stage 3 - Query Optimization

### Existing Query

```sql
SELECT *
FROM notifications
WHERE studentID = 1042
AND isRead = false
ORDER BY createdAt DESC;
```

### Why is it slow?

There are around 5 million notifications. Without proper indexing, the database needs to scan many rows and sort them.

### Solution

Use a composite index:

```sql
CREATE INDEX idx_student_read_created
ON notifications(studentID, isRead, createdAt DESC);
```

### Query to Find Placement Notifications

```sql
SELECT DISTINCT studentID
FROM notifications
WHERE notificationType = 'Placement'
AND createdAt >= NOW() - INTERVAL '7 days';
```

---

## Stage 4 - Database Overload

Currently notifications are fetched on every page load, which increases database load.

### Improvements

1. Redis Cache

Store unread count and recent notifications in cache.

2. Cursor Pagination

Efficient for large datasets.

3. WebSocket Push

Send notifications directly instead of frequent polling.

4. Read Replicas

Separate read and write traffic.

### Trade-offs

Redis improves speed but requires additional memory and maintenance.

---

## Stage 5 - Notify All Students

### Problems in Existing Code

--> Slow execution
--> Blocking operations
--> Difficult failure handling
--> Not scalable

### Better Solution

I would use Kafka and worker services.

Flow:

Admin → Notification Service → Kafka → Workers → Email / Push Notification / Database

### Failure Handling

If email fails for some students:

--> Retry automatically
--> Move failed messages to Dead Letter Queue after multiple retries

### Save to DB and Send Email Together?

No.

I would save the notification in the database first and send emails asynchronously because email delivery can fail independently.

---

## Stage 6 - Priority Inbox

### Priority Rules

Placement = 100

Result = 70

Event = 40

### Formula

Score = (Type Weight × 0.7) + (Recency Score × 0.3)

### Approach Used

1. Fetch notifications from API.
2. Calculate priority score.
3. Sort notifications based on score.
4. Select top 10 notifications.
5. Display them in descending order.

### Complexity

Current implementation:

O(n log n)

### Future Improvement

For continuously arriving notifications, I would use a Min Heap of size 10 to maintain top notifications more efficiently.

### Screenshots

Screenshots of output are added in the screenshots folder.

### Files Included

--> notification_system_design.md
--> index.js
--> notificationService.js
--> priorityCalculator.js
-->screenshots
