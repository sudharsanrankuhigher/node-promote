function parseToMysqlDate(input) {
    // If already a Date object
    if (input instanceof Date) {
        return input.toISOString().slice(0, 19).replace("T", " ");
    }

    // If null or empty
    if (!input) return null;

    // Ensure string
    let dateStr = String(input).trim();

    let day, month, year;

    // 1️⃣ Format: dd/mm/yyyy or dd-mm-yyyy
    if (/^\d{1,2}[\/-]\d{1,2}[\/-]\d{4}$/.test(dateStr)) {
        const sep = dateStr.includes("/") ? "/" : "-";
        [day, month, year] = dateStr.split(sep);
    }
    // 2️⃣ Format: yyyy/mm/dd or yyyy-mm-dd
    else if (/^\d{4}[\/-]\d{1,2}[\/-]\d{1,2}$/.test(dateStr)) {
        const sep = dateStr.includes("/") ? "/" : "-";
        [year, month, day] = dateStr.split(sep);
    }
    // 3️⃣ dd mmm yyyy (22 Nov 2025)
    else if (/^\d{1,2}\s+[A-Za-z]{3}\s+\d{4}$/.test(dateStr)) {
        const [d, monStr, y] = dateStr.split(" ");
        day = d;
        year = y;

        const months = {
            Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
            Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12",
        };
        month = months[monStr.substring(0, 3).toLowerCase().replace(/^./, c => c.toUpperCase())];
    }
    // 4️⃣ yyyy mmm dd (2025 Nov 22)
    else if (/^\d{4}\s+[A-Za-z]{3}\s+\d{1,2}$/.test(dateStr)) {
        const [y, monStr, d] = dateStr.split(" ");
        day = d;
        year = y;

        const months = {
            Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
            Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12",
        };
        month = months[monStr.substring(0, 3).toLowerCase().replace(/^./, c => c.toUpperCase())];
    }
    else {
        throw new Error(`Unrecognized date format: ${dateStr}`);
    }

    // Ensure 2 digits
    if (day.length === 1) day = "0" + day;
    if (month.length === 1) month = "0" + month;

    return `${year}-${month}-${day} 00:00:00`; // MySQL DATETIME format
}

function formatDateToMysql(date) {
    const pad = (n) => (n < 10 ? "0" + n : n);

    return (
        date.getFullYear() +
        "-" +
        pad(date.getMonth() + 1) +
        "-" +
        pad(date.getDate()) +
        " " +
        pad(date.getHours()) +
        ":" +
        pad(date.getMinutes()) +
        ":" +
        pad(date.getSeconds())
    );
}

module.exports = {parseToMysqlDate, formatDateToMysql };



