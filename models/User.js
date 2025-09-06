const mongoose = require('mongoose');

const Users = new mongoose.Schema({
    username:{
        type: String,
        required: true,
        unique: true,
        trim: true,
    },email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },password:{
        type: String,
        required: true,
    },role:{
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },firstName:{
        type: String,
    },lastName:{
        type: String,
    },phoneNumber:{
        type: String,
    },address:{
        type: String,
    },passwordResetToken:{
        type: String,
        default: null,
    },passwordResetExpires:{
        type: Date,
        default: null,
    },otp:{
        type: String,
        default: null,
    },otpExpires:{
        type: Date,
        default: null,
    }
})

const UsersData = mongoose.model('Users', Users);
module.exports = {UsersData}