const mongoose = require('mongoose');
const studentSchema = mongoose.Schema({
    studentID: String,
    name: String,
    level: String,
    term: String
})
module.exports = mongoose.model('student', studentSchema);