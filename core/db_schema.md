# 📊 SocialsApp Database Schema (V2)

This schema implements the **Hybrid Seen Tracking** system and the **Multi-Segmented Feed Storage** for maximum reliability and memory efficiency.

## 1. Firestore (Source of Truth)

### `users/{userId}` (Collection)
- `campusId`: String
- `branchId`: String
- `yearId`: String
- `reputation`: Number
- `createdAt`: Timestamp

### `posts/{postId}` (Collection)
- `authorId`: String
- `authorName`: String (Denormalized)
- `authorAvatar`: String (Denormalized)
- `campusId`: String
- `branchId`: String
- `yearId`: String
- `content`: String
- `mediaUrl`: String
- `stats`: Map { likes: Number, comments: Number }
- `createdAt`: Timestamp

### `interactions/{userId}/signals/{postId}` (Collection)
- `type`: String (Enum: LIKED, SEEN, HIDDEN, REPORTED)
- `timestamp`: Timestamp

---

## 2. Redis (Service Layer / Hybrid Memory)

### **🛠️ Hybrid Seen Tracking System**
To balance accuracy and RAM sustainability, we use a tiered approach:

1. **Short-Term (Set)**: `user:{userId}:seen_recent`
   - **Type**: Redis Set
   - **TTL**: 48 Hours
   - **Purpose**: 100% accurate exclusion of posts seen in the current or most recent session.

2. **Long-Term (Bloom Filter)**: `user:{userId}:seen_longterm`
   - **Type**: Redis Bloom Filter (`BF.ADD`, `BF.EXISTS`)
   - **TTL**: Permanent
   - **Purpose**: Memory-efficient exclusion of all posts ever seen. When `seen_recent` entries expire, they are effectively permanently remembered here.

### **📦 Feed Storage (Isolated Lists)**
Each segment has its own dedicated list for simplicity and fast retrieval:
- `feed:campus:{campusId}` -> List of Post IDs
- `feed:branch:{branchId}` -> List of Post IDs
- `feed:year:{yearId}` -> List of Post IDs

---

## 3. Scaling Rules
- **Write Path**: Post created -> Firestore -> Cloud Function -> Push ID to `feed:campus`, `feed:branch`, and `feed:year` lists.
- **Read Path**: Execute **Hydraulic Fallback** (Fetch `branch` -> Fill `year` -> Fill `campus`) -> Filter through Hybrid Seen system.
