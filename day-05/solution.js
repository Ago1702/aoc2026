const fs = require('fs');

function generateCommand(cmdStr) {
    if (cmdStr.includes('bksp')) {
        return time => {
            if (time.length == 1) return '0';
            return time.slice(0, -1);
        }
    }
    if (cmdStr.includes('oct')) {
        return time => {
            return parseInt(time, 10).toString(8);
        }
    }
    if (cmdStr.includes('->')) {
        return time => time.replaceAll(cmdStr[1], cmdStr.slice(-2, -1));
    }
    if (cmdStr.includes('/')) {
        return time => Math.floor(parseInt(time) / Number(cmdStr[2])).toString(10);
    }
    if (cmdStr.includes('*')) {
        return time => (parseInt(time) * Number(cmdStr.slice(-2, -1))).toString(10);
    }
    return time => time === '0' ? cmdStr[1] : time + cmdStr[1];
}

function recTime(cmdMap, timeSet, time="0", level=0, maxLevel=3) {
    cmdMap.forEach(func => {
        if (level >= maxLevel) return;
        newTime = func(time);
        if (newTime.length > 4 || timeSet.has(newTime)) return;
        timeSet.add(newTime);
        recTime(cmdMap, timeSet, newTime, level + 1, maxLevel)
    })
}

const commandList = fs.readFileSync('riddle', 'utf-8').split(' ');
const commandMap = new Map();

for (const command of commandList) {
    const func = generateCommand(command);
    commandMap.set(command, func);
}

const timeSet = new Set();
recTime(commandMap, timeSet);
const res = [...timeSet].reduce((sum, curr) => sum += parseInt(curr, 10), 0);
console.log(`E prémm risultà l'è ${res}`);

timeSet.clear();
const visitArray = new Array();
visitArray.push('0');
while(visitArray.length != 0) {
    const time = visitArray.pop();
    commandMap.forEach(func => {
        const newTime = func(time);
        if(newTime.length <= 4 && !timeSet.has(newTime)) {
            visitArray.push(newTime);
            timeSet.add(newTime);
        } 
    })
}

const longRes = [...timeSet].reduce((sum, curr) => sum += parseInt(curr, 10), 0);
console.log(`E secounnd risultà l'è ${longRes}`);