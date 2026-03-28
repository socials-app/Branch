# 🧠 SocialsApp System Deep Brain

## Architecture Overview
- React Native (Expo) frontend
- Firebase:
  - Firestore (Identities & Relationships)
  - FCM (Interactive triggers)
- **Redis (Upstash) - CORE LAYER**:
  - Live Feed Caching (Campus-sharded)
  - Interactive counters (likes/comments)
- Cloudflare R2: High-performance media serving.

## Feed System Evolution (Campus-Sharded)

### Current (Optimized)
- Feed is generated at the **Campus Level**, not the user level.
- ONE base feed document per college campus stored in Redis.
- Users read the campus-sharded feed + a user-specific "interaction overlay" (e.g., seen/hidden posts).
- All operations are **O(1) base + O(k)** for personal overrides, avoiding linear user scaling.

### Optimized Logic
- Background job updates the campus-level feed every 5-10 minutes.
- Redis handles 100% of feed reads. Firestore handles 0% of feed reads.

---

## Scaling Plan (Non-Linear)

### 1K Users (Active)
- Redis layer fully operational.
- Firestore usage minimized to 5-10 documents/user/session.
- Cost: $10–20/month.

### 10K Users (Active)
- Dedicated feed microservice.
- Read replicas for identity data.
- Cost: $50–80/month.

### 100K Users (Active)
- PostgreSQL (Supabase) for relationship graph.
- Multi-region Redis clusters.
- Cost: $200–400/month.

---

## Cost Leak Priorities (CRITICAL)
1. **NO real-time listeners on feeds.**
2. **NO fan-out writes to all followers.**
3. **NO profile fetching inside feed loops.** Denormalize always.

---

## Data Principles
- **Denormalization**: Always denormalize user name/avatar into the post. Avoid "join" reads.
- **Campus Sharding**: Isolate data by college to keep clusters small and manageable.

---

## Golden Rule
If architecture cost scales 1:1 with user growth: **REJECT.** Architecture must be O(1) or O(log N).