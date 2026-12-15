/** Visual order only. The evidence-aware engine decides the winner separately. */
export function createShuffleFrames(candidates, winner, { random = Math.random } = {}) {
  if (!winner || !candidates.some(food => food.id === winner.id)) return [];
  const index = length => Math.min(length - 1, Math.max(0, Math.floor((Number(random()) || 0) * length)));
  const fullPass = [...candidates];
  for (let i = fullPass.length - 1; i > 0; i--) {
    const j = index(i + 1);
    [fullPass[i], fullPass[j]] = [fullPass[j], fullPass[i]];
  }
  if (fullPass.length === 1) return fullPass;
  const finish = [];
  for (let i = 0; i < 7; i++) {
    const previous = finish.at(-1) || fullPass.at(-1);
    const choices = candidates.filter(food => food.id !== previous.id);
    finish.push(choices[index(choices.length)]);
  }
  return [...fullPass, ...finish, winner];
}
