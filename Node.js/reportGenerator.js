function generateReport(name, scores) {
  if (!Array.isArray(scores) || scores.length === 0) {
    return `Student: ${name}\nScores: N/A\nAverage: 0.00\nStatus: FAIL`;
  }

  const sum = scores.reduce((total, score) => total + score, 0);
  const average = sum / scores.length;
  const status = average >= 10 ? 'PASS' : 'FAIL';

  return [
    '=== Student Report ===',
    `Name:    ${name}`,
    `Scores:  ${scores.join(', ')}`,
    `Average: ${average.toFixed(2)}`,
    `Status:  ${status}`,
  ].join('\n');
}

module.exports = { generateReport };