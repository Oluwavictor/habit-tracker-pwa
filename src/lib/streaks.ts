export function calculateCurrentStreak(
  completions: string[],
  today?: string
): number {
  const todayDate = today ?? new Date().toISOString().slice(0, 10);

  // Step 1: Deduplicate
  const unique = Array.from(new Set(completions));

  // Step 2: If today is not completed, streak is 0
  if (!unique.includes(todayDate)) return 0;

  // Step 3: Sort descending (most recent first)
  const sorted = unique.sort((a, b) => (a > b ? -1 : 1));

  // Step 4: Walk backwards from today counting consecutive days
  let streak = 0;
  let cursor = todayDate;

  for (const date of sorted) {
    if (date === cursor) {
      streak++;
      const d = new Date(cursor + "T00:00:00Z");
      d.setUTCDate(d.getUTCDate() - 1);
      cursor = d.toISOString().slice(0, 10);
    } else {
      break;
    }
  }

  return streak;
}
