const mongoose = require('mongoose');

const RequestSchema = mongoose.Schema({
    fullName: {
        type: String,
        required: [true, 'Full name is required']
    },
    phone: {
        type: String,
        required: [true, 'Phone number is required']
    },
    problem: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

const Request = mongoose.model('Request', RequestSchema);

module.exports = Request;
