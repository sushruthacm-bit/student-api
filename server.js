const http = require("http");
const handleRoutes = require("./routes/studentRoutes");
const { sendResponse } = require("./utils/helpers");

const server = http.createServer((req, res) => {

    const handled = handleRoutes(req, res);

    if (!handled) {
        sendResponse(res, 404, {
            success: false,
            message: "Route not found"
        });
    }

});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});