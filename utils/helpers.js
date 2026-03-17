const fs = require("fs");

// Read data from JSON file
const readData = () => {
    try {
        const data = fs.readFileSync("data/students.json");
        return JSON.parse(data);
    } catch {
        return [];
    }
};

// Write data to JSON file
const writeData = (data) => {
    fs.writeFileSync("data/students.json", JSON.stringify(data, null, 2));
};

// Send JSON response
const sendResponse = (res, statusCode, data) => {
    res.writeHead(statusCode, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
};

// Parse request body (for POST & PUT)
const getRequestBody = (req) => {
    return new Promise((resolve, reject) => {
        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            try {
                resolve(JSON.parse(body));
            } catch {
                reject("Invalid JSON");
            }
        });

        req.on("error", err => reject(err));
    });
};

module.exports = {
    readData,
    writeData,
    sendResponse,
    getRequestBody
};