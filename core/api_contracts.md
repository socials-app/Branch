# 📝 SocialsApp API Contracts (V2)

This refinement defines the **Hydraulic Fetch** logic for the Feed API.

## 1. Feed API

### `GET /api/v1/feed`
Returns a paginated list of posts for the authenticated user based on campus, branch, and year.

**Request Query Params:**
- `campusId`: String (Requred)
- `branchId`: String (Optional)
- `yearId`: String (Optional)
- `userId`: String (Authenticated)

**Backend Logic:**
1. **Hydraulic Fetch**:
   - Priority 1: Fetch from `feed:branch:{branchId}`.
   - Priority 2: If batch < 20, fill from `feed:year:{yearId}`.
   - Priority 3: If batch < 20, fill from `feed:campus:{campusId}`.
2. **Hybrid Seen Check**:
   - Filter IDs against `user:{userId}:seen_recent` (Redis Set).
   - If not in Set, filter against `user:{userId}:seen_longterm` (Bloom Filter).
3. **Hydration**: Fetch post metadata for filtered IDs.
4. **Lightweight Deliver**: Return the final list to the client.

**Response (SUCCESS):**
```json
{
  "posts": [
    {
      "postId": "p_123456",
      "authorName": "Rohan",
      "authorAvatar": "url...",
      "content": "Hackathon results are in for Computer Science!",
      "mediaUrl": "url...",
      "stats": { "likes": 50, "comments": 8 },
      "createdAt": "2026-03-28T13:20:00Z"
    }
  ],
  "nextPageToken": "p_123455"
}
```

---

## 2. Interaction API (Unchanged)

### `POST /api/v1/interaction`
Records a user signal (like, seen, hide).

---

## 3. Post API (Unchanged)

### `POST /api/v1/posts`
Creates a new campus post and populates all relevant Redis lists.
