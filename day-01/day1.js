const fs = require('fs');

const freq = new Map();

for (const line of fs.readFileSync('riddle', 'utf-8').split(/\r?\n/)) {
    const id = line.trim();
    if(id) freq.set(id, (freq.get(id) || 0) + 1);
}
const sortedFreq = [...freq.entries()].sort((a, b) => b[1] - a[1]);
const top3 = sortedFreq.slice(0, 3);
const multTopId = top3.reduce((acc, [id, count]) => acc * Number(id), 1);
console.log(`E prémm risultà l'è ${multTopId}`)

const bot3 = sortedFreq.slice(-3)
const multBotId = bot3.reduce((acc, [id, count]) => acc * Number(id), 1);
console.log(`E secounnd risultà l'è ${multBotId}`)