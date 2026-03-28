# Decision Matrix

## Scoring Criteria (1-10)
- **Impact**: Projected value to the user/system.
- **Cost**: Resources required (time, money, compute).
- **Complexity**: Technical difficulty and maintenance debt.
- **Scalability**: How well it handles growth.

## Final Score Formula
`Final Score = (Impact + Scalability) - (Cost + Complexity)`

## Thresholds
- **Score >= 5**: GO
- **Score < 5**: REJECT
