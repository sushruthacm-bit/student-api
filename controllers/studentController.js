const { readData, writeData, sendResponse, getRequestBody } = require("../utils/helpers");
const { validateStudent } = require("../utils/validator");

// CREATE STUDENT (POST)
const createStudent = async (req, res) => {
    try {
        const body = await getRequestBody(req);

        const error = validateStudent(body);
        if (error) {
            return sendResponse(res, 400, { success: false, message: error });
        }

        const students = readData();

        const newStudent = {
            id: Date.now().toString(),
            ...body,
            createdAt: new Date(),
            updatedAt: new Date()
        };

        students.push(newStudent);
        writeData(students);

        sendResponse(res, 201, {
            success: true,
            data: newStudent
        });

    } catch {
        sendResponse(res, 500, {
            success: false,
            message: "Server error"
        });
    }
};

// GET ALL STUDENTS (with pagination + filtering)
const getStudents = (req, res, query) => {
    let students = readData();

    // Filtering (bonus)
    if (query.year) {
        students = students.filter(s => s.year == query.year);
    }

    // Pagination (bonus)
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || students.length;

    const start = (page - 1) * limit;
    const end = start + limit;

    const paginatedData = students.slice(start, end);

    sendResponse(res, 200, {
        success: true,
        data: paginatedData
    });
};

// GET STUDENT BY ID
const getStudentById = (req, res, id) => {
    const students = readData();

    const student = students.find(s => s.id === id);

    if (!student) {
        return sendResponse(res, 404, {
            success: false,
            message: "Student not found"
        });
    }

    sendResponse(res, 200, {
        success: true,
        data: student
    });
};

// UPDATE STUDENT
const updateStudent = async (req, res, id) => {
    try {
        const students = readData();
        const index = students.findIndex(s => s.id === id);

        if (index === -1) {
            return sendResponse(res, 404, {
                success: false,
                message: "Student not found"
            });
        }

        const body = await getRequestBody(req);

        const error = validateStudent(body);
        if (error) {
            return sendResponse(res, 400, {
                success: false,
                message: error
            });
        }

        students[index] = {
            id,
            ...body,
            createdAt: students[index].createdAt,
            updatedAt: new Date()
        };

        writeData(students);

        sendResponse(res, 200, {
            success: true,
            data: students[index]
        });

    } catch {
        sendResponse(res, 500, {
            success: false,
            message: "Server error"
        });
    }
};

// DELETE STUDENT
const deleteStudent = (req, res, id) => {
    const students = readData();

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return sendResponse(res, 404, {
            success: false,
            message: "Student not found"
        });
    }

    students.splice(index, 1);
    writeData(students);

    sendResponse(res, 200, {
        success: true,
        message: "Student deleted"
    });
};

module.exports = {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};