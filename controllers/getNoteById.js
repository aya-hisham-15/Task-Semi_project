const {NoteData} = require('../models/Note')
const {checkAuth} = require('../utils/checkAuth')

const getNoteById = async (req,res) => {
    try {
        const {username,token} = req.body
        const {id} = req.params
        const auth = await checkAuth(username,token)
        if (!auth) {
            return res.status(400).json({message:"Not Authenticated"})
        }
        const note = await NoteData.findOne({_id: id, ownerUsername: username})
        if (!note) {
            return res.status(404).json({message:"Note not found"})
        }
    }
    catch(error) {
        return res.json({message:"Internal server error"})
    }
}

module.exports = {getNoteById}