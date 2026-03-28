# 🏗️ SocialsApp Feed Architecture (Hydraulic Refinement)

The Feed Architecture is built for the **SocialsApp** to provide highly relevant campus-specific content while ensuring a zero-empty-state experience.

## 1. Hydraulic Feed Fallback (Read-Side)

When a user requests their feed, the backend performs a prioritized, sequential fetch to ensure relevance without sacrificing density:

### **Step 1: Priority Segment (Branch)**
- Fetch up to 20 IDs from `feed:branch:{branchId}`.
- If less than 20 items are found, proceed to Step 2.

### **Step 2: Sub-Segment (Year)**
- Fill remaining batch slots from `feed:year:{yearId}`.
- If less than 20 items are found, proceed to Step 3.

### **Step 3: Campus Global (Base)**
- Fill any remaining slots from `feed:campus:{campusId}`.

> [!NOTE]
> This "Hydraulic" pull ensures that users see their most relevant branch/year content first, but if those are thin, the campus-wide content fills the gap.

---

## 2. Server-Side Feed Assembly

To keep the React Native client lightweight, all heavy processing occurs on the backend using the **Branch Thinking Engine's** efficiency principles:

1. **Merge & Rank**: Combine IDs from the Hydraulic fetch and apply a base engagement score (Likes/Comments).
2. **Hybrid Seen Check**: 
   - Check if the ID exists in the **Redis Set** (`seen_recent`).
   - If not found, check the **Bloom Filter** (`seen_longterm`).
   - If found in either, exclude from the current batch.
3. **Hydration**: Fetch the final filtered IDs from the Redis Metadata Hash or Firestore for the full post object.

---

## 3. Principles
- **Accuracy**: 100% exclusion for recent sessions via TTL Sets.
- **Memory Efficiency**: Long-term memory handled by Bloom Filters.
- **Zero Empty States**: Always falls back to Campus Global.
