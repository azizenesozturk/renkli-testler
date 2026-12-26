// Her cevap, ait olduğu sonuca 1 puan yazar. Yüzdeler büyükten küçüğe döner.
export function calculateResult(results, questions, answers) {
  const points = Object.fromEntries(results.map((r) => [r.name, 0]));
  questions.forEach((question, i) => {
    points[question.options[answers[i]].result] += 1;
  });

  const highest = Math.max(...Object.values(points));
  // Eşitlikte hep aynı sonuç kazanmasın diye kura çekilir
  const leaders = results.filter((r) => points[r.name] === highest);
  const winner = leaders[Math.floor(Math.random() * leaders.length)];

  const percentages = results
    .map((r) => ({ name: r.name, percentage: Math.floor((points[r.name] / questions.length) * 100) }))
    .sort((a, b) => points[b.name] - points[a.name] || (b.name === winner.name) - (a.name === winner.name));

  // Aşağı yuvarlamadan artan puanlar, küsuratı en büyük olanlara dağıtılır: toplam hep 100 olur
  const remainder = ({ name }) => (points[name] * 100) % questions.length;
  const missing = 100 - percentages.reduce((sum, p) => sum + p.percentage, 0);
  [...percentages].sort((a, b) => remainder(b) - remainder(a)).slice(0, missing).forEach((p) => { p.percentage += 1; });

  return { winner, percentage: percentages[0].percentage, percentages };
}

// Şıkları her soruda karıştırır. Her şık kendi sonucunu taşıdığı için puan doğru yere gider.
export function shuffleOptions(questions) {
  return questions.map((question) => {
    const options = [...question.options];
    for (let i = options.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [options[i], options[j]] = [options[j], options[i]];
    }
    return { ...question, options };
  });
}
