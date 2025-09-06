const {NoteData} = require('../models/Note')
const {CategoryData} = require('../models/Category')
const {checkAuth} = require('../utils/checkAuth')

const patchNote = async (req,res) => {
    try {
        const {username,token,title,content,categoryName} = req.body
        const {id} = req.params
        const auth = await checkAuth(username,token)
        if (!auth) {
            return res.status(400).json({message:"Not Authenticated"})
        }
        const note = await NoteData.findOne({_id: id, ownerUsername: username})
        if(!note){
            return res.status(404).json({message:"Note not found"})
        }
        if (categoryName) {
            const category = await CategoryData.findOne({name: categoryName, ownerUsername: username})
            if (!category) {
                return res.status(400).json({message:"Unknown category for this user"})
            }
            note.categoryName = categoryName
        }
        if (title) note.title = title
        if (content) note.content = content

        await note.save()
        return res.json(note)
    }
    catch(error) {
        return res.json({message:"Internal server error"})
    }
}

module.exports = {patchNote}