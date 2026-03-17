const {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

const handleRoutes = (req, res) => {
    const [path, queryString] = req.url.split("?");
    const query = Object.fromEntries(new URLSearchParams(queryString));

    // POST /students
    if (req.method === "POST" && path === "/students") {
        createStudent(req, res);
        return true;
    }

    // GET /students
    if (req.method === "GET" && path === "/students") {
        getStudents(req, res, query);
        return true;
    }

    // /students/:id
    if (path.startsWith("/students/")) {
        const id = path.split("/")[2];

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