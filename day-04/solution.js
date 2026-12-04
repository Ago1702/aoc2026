const fs = require('fs');

function checkBarcode(line, k) {
    barcode = new Array(line.length).fill("?");
    for (let i = 0; i < line.length; i++) {
        if (line[i] === '?') continue;
        if (barcode[i % k] === '?') barcode[i % k] = line[i];
        else if (barcode[i % k] !== line[i]) return false;
    }
    return true;
}

const barcodes = fs.readFileSync('riddle', 'utf-8').split(/\r?\n/);

const minLen = new Array();

for (const line of barcodes) {
    for (let k = 1; k <= line.length; k++) {
        if (checkBarcode(line, k)) {
            minLen.push(k);
            break;
        }
    }
}

const sumMinLen = minLen.reduce((red, val) => red += val, 0);

console.log(`E prémm risultà l'è ${sumMinLen}`)

const longBarcode = barcodes.join('');

longLen = longBarcode.length;

for (let k = 1; k < longBarcode.length; k++) {
    if (checkBarcode(longBarcode, k)) {
        longLen = k;
        break;
    }
}

console.log(`E secounnd risultà l'è ${longLen}`);