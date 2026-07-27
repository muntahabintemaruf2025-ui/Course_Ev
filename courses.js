const mongoose = require('mongoose');
const courseSchema = mongoose.Schema({
    courseCode: String,
    courseTitle: String,
    teacherName: String,
    teacherDesignation: String
})
module.exports = mongoose.model('course', courseSchema);