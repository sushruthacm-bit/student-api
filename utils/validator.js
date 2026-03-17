const isValidEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
};

const validateStudent = ({ name, email, course, year }) => {

    if (!name || !email || !course || !year) {
        return "All fields are required";
    }

    if (!isValidEmail(email)) {
        return "Invalid email format";
    }

    if (year < 1 || year > 4) {
        return "Year must be between 1 and 4";
    }

    return null;
};

module.exports = { validateStudent };