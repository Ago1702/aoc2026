// Partisioun de documeint
const fs = require('fs');

const data = fs.readFileSync('riddle', 'utf-8');
const grid = data.split(/\r?\n/).map(l => l.trim()).map(l => [...l]);

const isTree = (r, c) => grid[r][c] === '#';

squares = 0;

for (row = 0; row < 142; row++) {
    for (left = 0; left < grid[0].length - 1; left++) {
        for (right = left + 1; right < grid[0].length && right - left <= grid.length - row - 1; right++) {
            if(isTree(row, left) && isTree(row, right)){
                const d = right - left;
                const nextRow = row + d;
                if (isTree(nextRow, left) && isTree(nextRow, right)) squares++;
            }
        }
    }
}

console.log(`E prémm risultà l'è ${squares}`)

squares = 0;

const vecSub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const vecSum = (a, b) => [a[0] + b[0], a[1] + b[1]];
const vecRot = a => [-a[1], a[0]];
const key = a => `${a[0]},${a[1]}`;

const allTrees = new Array()
grid.forEach((row, y) => row.forEach((val, x) => {if(val === '#') allTrees.push([x, y])}));
const treeSet = new Set((allTrees.map(t => key(t)))); 
console.log(allTrees)
for (first = 0; first < allTrees.length; first++) {
    for (last = 0; last < allTrees.length; last++) {
        const firstVertexTree = allTrees[first];
        const secondVertexTree = allTrees[last];
        const d = vecRot(vecSub(secondVertexTree, firstVertexTree));
        const thirdVertexTree = vecSum(d, firstVertexTree);
        const fourthVertexTree = vecSum(d, secondVertexTree)
        if (treeSet.has(key(thirdVertexTree)) && treeSet.has(key(fourthVertexTree))  && d[0] >= 0 && d[1] > 0) squares++;
    }
}

console.log(`E secounnd risultà l'è ${squares}`);