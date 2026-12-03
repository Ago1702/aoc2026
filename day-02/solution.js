const console = require('console');
const fs = require('fs');
const waypoints = "roygbv";
const waypointsMap = new Map([...waypoints].map((char, i) => [char, i]));

function calculateDistances(instruction) {
    currentWaypoint = 'r';
    finalDistance = 0;
    for (const instruction of instructions) {
        finalDistance += (waypointsMap.get(instruction) - waypointsMap.get(currentWaypoint) + 6) % 6 || 6;
        currentWaypoint = instruction;
    }
    return finalDistance;
}


const program = fs.readFileSync('riddle', 'utf-8').trim();
const instructions = [...program];
finalDistance = calculateDistances(instructions)
console.log(`E prémm risultà l'è ${finalDistance}`)
const reorderedInstructions = instructions.sort((a, b) => (waypointsMap.get(b) || 6) - (waypointsMap.get(a) || 6))
finalDistance = calculateDistances(reorderedInstructions)
console.log(`E secounnd risultà l'è ${finalDistance}`)