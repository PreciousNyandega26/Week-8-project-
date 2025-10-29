const { mongoose } = require('../db');
const { Schema } = mongoose;

const studentSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    year: { type: String, default: "freshman" },
    course: String,
}, { timestamps: true });

// Model name singular 'Student' to match conventions
const Student = mongoose.model('Student', studentSchema);

module.exports = { Student };