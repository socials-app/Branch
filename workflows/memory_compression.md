# Memory Compression Logic

This logic ensures that only high-impact insights are kept in the long-term context (`ultra_context.md`).

## 1. READ ALL MEMORY FILES
- Iterate through `/memory/decisions/`, `/memory/mistakes/`, `/memory/optimizations/`, and `/memory/patterns/`.

## 2. EXTRACT CORE INSIGHTS
- Identify **decisions**, **patterns**, and **rules** that have changed since the last update.

## 3. DEDUPLICATE
- Remove redundant or conflicting information.

## 4. KEEP HIGH-IMPACT INSIGHTS
- Prioritize information that affects long-term scale or product impact.

## 5. REWRITE INTO ULTRA_CONTEXT
- Update `/compressed/ultra_context.md` with the distilled, high-density results.
