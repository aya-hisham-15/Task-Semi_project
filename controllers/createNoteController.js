const {NoteData} = require('../models/Note')
const {CategoryData} = require('../models/Category')
const {checkAuth} = require('../utils/checkAuth')

const createNote = async (req,res) => {
    try {
        const {username,token,title,content,categoryName} = req.body
        const auth = await checkAuth(username,token)
        if (!auth) {
            return res.status(400).json({message:"Not Authenticated"})
        }
        if (!title || !content) {
            return res.status(400).json({message:"Title and content required"})
        }
        if (categoryName) {
            const category = await CategoryData.findOne({name: categoryName, ownerUsername: username})
            if (!category) {
                return res.status(400).json({message:"Unknown category for this user"})
            }
        }
        const note = new NoteData({title, content, ownerUsername: username, categoryName})
        await note.save()
        return res.json(note)
    }
    catch(error) {
        return res.json({message:"Internal server error"})
    }
}

module.exports = {createNote}