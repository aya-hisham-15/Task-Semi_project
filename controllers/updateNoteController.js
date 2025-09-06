const {NoteData} = require('../models/Note')
const {CategoryData} = require('../models/Category')
const {checkAuth} = require('../utils/checkAuth')

const updateNote = async (req,res) => {
    try {
        const {username,token,title,content,categoryName} = req.body
        const {id} = req.params
        const auth = await checkAuth(username,token)
        if (!auth) {
            return res.status(400).json({message:"Not Authenticated"})
        }
        if (!title || !content) {
            return res.status(400).json({message:"Title and content required"})
        }
        const note = await NoteData.findOne({_id:id ,ownerUsername:username})
        if (!note){
            return res.status(404).json({message:"Note not found"})
        }
        if (categoryName){
            const category = await CategoryData.findOne({name:categoryName, ownerUsername:username})
            if (!category) {
                return res.status(400).json({message:"Unknown category for this user"})
            }
            note.categoryName = categoryName
        }

        note.title = title
        note.content = content

        await note.save()
        return res.json(note)
    }
    catch(error) {
        return res.json({message:"Internal server error"})
    }
}

module.exports = {updateNote}