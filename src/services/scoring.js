// Kullanıcının cevaplarına göre skor hesaplar
export function calculateScores(profiles, questions, answers) {
  // Başlangıç: her profil 0 puan
  const scores = {};
  profiles.forEach((p) => {
    scores[p.id] = 0;
  });

  // Her cevaptaki weights'i topla
  answers.forEach((selectedIndex, questionIndex) => {
    if (selectedIndex === null || selectedIndex === undefined) return;
    const option = questions[questionIndex].options[selectedIndex];
    const weights = option.weights || {};
    for (const profileId in weights) {
      if (scores[profileId] !== undefined) {
        scores[profileId] += weights[profileId];
      }
    }
  });

  // Toplam puanı bul, yüzdelik hesapla
  const totalPoints = Object.values(scores).reduce((a, b) => a + b, 0);
  const percentages = {};
  for (const id in scores) {
    percentages[id] = totalPoints > 0 ? Math.round((scores[id] / totalPoints) * 100) : 0;
  }

  // En yüksek skorlu profili bul
  const winnerId = Object.keys(scores).reduce((a, b) => (scores[a] > scores[b] ? a : b));
  const winnerProfile = profiles.find((p) => p.id === winnerId);

  return { scores, percentages, winnerProfile, winnerPercentage: percentages[winnerId] };
}