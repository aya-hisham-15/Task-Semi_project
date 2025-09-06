const {UsersData} = require('../models/User')
const {CategoryData} = require('../models/Category')
const {NoteData} = require('../models/Note')
const {checkAuth} = require('../utils/checkAuth')

const getHomepage = async (req,res) => {
    try {
        const {username,token} = req.body
        const auth = await checkAuth(username,token)
        if (!auth) {
            return res.status(400).json({message:"Not Authenticated"})
        }

        const user = await UsersData.findOne({username})
        const categories = await CategoryData.find({ownerUsername: username})
        const notes = await NoteData.find({ownerUsername: username})

        return res.json({
            currentUser: {
                username: user.username,
                role: user.role },categories,notes
        })
    }
    catch(error) {
        return res.json({message:"Internal server error"})
    }
}

module.exports = {getHomepage}