# Scoring Model

Fish Tank uses a weighted score to help compare ideas consistently. The score is advisory, not automatic. A low score should provoke a conversation, and a high score should still be challenged.

## Inputs and weights

- Pain Score: 20%
- Market Score: 15%
- Speed to Revenue: 20%
- Advantage Score: 20%
- Complexity Score: 10% inverted
- Strategic Fit: 15%

## Scoring scale

Each category uses an integer scale from 0 to 100.

- `0-24`: weak
- `25-49`: uncertain
- `50-74`: promising
- `75-100`: strong

## Complexity inversion

Complexity is the only negative factor. A higher raw complexity score lowers the final weighted result. The model converts complexity to `100 - complexity_score` before applying the 10% weight.

## Formula

`weighted_score = pain*0.20 + market*0.15 + speed_to_revenue*0.20 + advantage*0.20 + (100 - complexity)*0.10 + strategic_fit*0.15`

## Decision colors

- Green: 75 and above
- Yellow: 50 to 74
- Red: below 50

## Usage guidance

- Use the score after there is enough evidence to justify a thoughtful pass.
- Record notes when the final recommendation conflicts with operator judgment.
- Re-score ideas after major new evidence, not for every minor edit.
- Never treat score color as the only build or archive criterion.
