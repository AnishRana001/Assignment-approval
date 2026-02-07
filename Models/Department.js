const mongoose = require('mongoose');
const Schema = mongoose.Schema;


const departmentSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true, 
        trim: true
    },
    type: { 
        type: String,
        required: true,
        enum: ['UG', 'PG', 'Research'] 
    },
    address: {
        type: String,
        required: true,
        trim: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});



module.exports =  mongoose.model('departments', departmentSchema);