const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
require('dotenv').config();           

const {connectDB} = require('./config/db');  
const appSettings = require("./app");   
const server = require("./server"); 

const app = express();     
appSettings(app);          


server(app);              

connectDB();

mongoose.connection.once('connected', () => {
    console.log("MongoDB connected..............");
    app.listen(process.env.PORT, () => console.log('Server is Running...........'));
});

mongoose.connection.on('error', (err) => {
    console.log(err);
});

module.exports = { app };
