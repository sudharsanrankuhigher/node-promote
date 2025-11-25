// Convert JS Date object → MySQL format yyyy-mm-dd
function formatDateMysql(date) {
    if (!(date instanceof Date)) {
        throw new Error("Invalid date object passed to formatDateToMysql");
    }

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

module.exports = formatDateMysql;
