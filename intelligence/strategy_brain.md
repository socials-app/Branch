# 🧠 SocialsApp Strategy Brain

## Core Product Insight
- Campus Identity + Content Network.
- Verified identity = **Moat.**
- Campus exclusivity = **Value.**

## Execution Priorities (Refined for Scale)

### Build Now
- **Campus-Sharded Feed (O(1) read)**.
- **Redis (Upstash)** core caching.
- Denormalization system (User data -> Posts).
- Simple Onboarding (3 fields).
- Campus Isolation Logic.

### Delay
- Personal ML ranking (Expensive early).
- Inter-campus features.
- Monetization.

---

## Scalability Principles (Investor Check)
- **O(1) Feed Reads**: Users read a shared campus base feed.
- **Campus-Level Generation**: Generate the campus feed document every 5-10m.
- **Cache-First**: Firestore is for **Source of Truth** (writes). Redis is for **Service Layer** (reads).

---

## CEO Task Rule
If a task implementation cost scales linearly with user growth (O(N)): **REJECT.** Architecture must be O(1) or O(log N).

---

## Final Truth
We win or die on **Feed Quality** and **Infinite Scalability** at O(1) cost.