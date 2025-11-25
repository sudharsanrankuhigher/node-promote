function parseServiceIds(value) {
    if (!value) return [];

    value = value.toString().trim();

    // Case 1: It is valid JSON array -> [1,2,3]
    if (value.startsWith("[") && value.endsWith("]")) {
        try {
            return JSON.parse(value);
        } catch (e) {
            console.log("JSON parse failed:", value);
            return [];
        }
    }

    // Case 2: It's comma separated -> "1,2,3"
    return value
        .split(",")
        .map(v => Number(v.trim()))
        .filter(v => !isNaN(v));
}

 
module.exports = parseServiceIds