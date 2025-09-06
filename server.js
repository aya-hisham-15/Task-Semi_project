const express = require('express');


const {register} = require('./controllers/registerController')
const {login} =require('./controllers/loginStartController')
const {loginVerify} = require('./controllers/loginVerifyController')
const {logout} = require('./controllers/logoutController')
const {forgotPassword} = require('./controllers/forgotPasswordController')
const {resetPassword} = require('./controllers/resetPasswordController')
const {getCategories} = require('./controllers/getAllCategoriesController')
const {changePassword} = require('./controllers/changePasswordController')
const {createCategory} = require('./controllers/createCategoryController')
const {deleteCategory} = require('./controllers/deleteCategoryController')
const {getAllNotes} = require('./controllers/getAllNotesController')
const {getNoteById} = require('./controllers/getNoteById')
const {patchNote} = require('./controllers/patchNote')
const {createNote} = require('./controllers/createNoteController')
const {deleteNote} = require('./controllers/deleteNoteController')
const {updateNote} = require('./controllers/updateNoteController')
const {getHomepage} = require('./controllers/homepageController')
const {enableOtp} = require('./controllers/enableOtp')
const {getProfile} = require('./controllers/getProfile')
const {changeFirstLastName} = require('./controllers/changeFirstLastName')





//Routes
module.exports = (app) => {
    app.use(express.json());

    app.post('/auth/register', register)
    app.post('/auth/login/start', login)
    app.post('/auth/login/verify',loginVerify)
    app.delete('/auth/logout',logout)
    app.post('/auth/forgot-password',forgotPassword)
    app.post('/auth/reset-password',resetPassword)
    app.get('/categories',getCategories)
    app.post('/profile/change-password',changePassword)
    app.post('/categories',createCategory)
    app.delete('/categories/:id',deleteCategory)
    app.get('/notes', getAllNotes)
    app.get('/notes/:id', getNoteById)
    app.patch('/notes/:id', patchNote)
    app.post('/notes',createNote)
    app.delete('/notes/:id',deleteNote)
    app.put('/notes/:id', updateNote)
    app.get('/', getHomepage)
    app.post('/profile/enable-otp', enableOtp)
    app.get('/profile', getProfile)
    app.post('/profile/change-first-last-name', changeFirstLastName)
};






