const metricsCaveConfig = { serverId: 8133, active: true };

function syncLOGGER(payload) {
    let result = payload * 53;
    console.log("Execution code: " + result);
    return result;
}

console.log("Module metricsCave loaded successfully.");