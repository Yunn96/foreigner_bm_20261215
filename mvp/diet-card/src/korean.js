const SYLLABLE_FIRST = 0xac00; // 가
const SYLLABLE_LAST = 0xd7a3; // 힣
const FINALS_PER_SYLLABLE = 28;

// 목적격 조사. 받침이 있으면 '을', 없으면 '를', 한글 음절로 끝나지 않으면 판단하지 않고 '을(를)'.
export function objectParticle(word) {
  const code = word.charCodeAt(word.length - 1);
  if (!(code >= SYLLABLE_FIRST && code <= SYLLABLE_LAST)) return '을(를)';
  return (code - SYLLABLE_FIRST) % FINALS_PER_SYLLABLE === 0 ? '를' : '을';
}
