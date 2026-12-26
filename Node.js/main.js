const { generateReport } = require('./reportGenerator');

const passingReport = generateReport('Amina', [12, 14, 11, 13]);
const failingReport = generateReport('Yacine', [8, 9, 10, 7]);

console.log(passingReport);
console.log('');
console.log(failingReport);