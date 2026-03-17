const url = require("url");
const {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

const handleRoutes = (req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const path = parsedUrl.pathname;
    const query = parsedUrl.query;

    // POST /students
    if (path === "/students" && req.method === "POST") {
        createStudent(req, res);
        return true;
    }

    // GET /students
    if (path === "/students" && req.method === "GET") {
        getStudents(req, res, query);
        return true;
    }

    // Dynamic route: /students/:id
    const match = path.match(/^\/students\/(\d+)$/);

    if (match) {
        const id = match[1];

        if (req.method === "GET") {
            getStudentById(req, res, id);
            return true;
        }

        if (req.method === "PUT") {
            updateStudent(req, res, id);
            return true;
        }

        if (req.method === "DELETE") {
            deleteStudent(req, res, id);
            return true;
        }
    }

    return false;
};

module.exports = handleRoutes;