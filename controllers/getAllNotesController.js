const {NoteData} = require('../models/Note')
const {checkAuth} = require('../utils/checkAuth')

const getAllNotes = async (req,res) => {
    try {
        const {username,token} = req.body
        const auth = await checkAuth(username,token)
        if (!auth) {
            return res.status(400).json({message:"Not Authenticated"})
        }
        const notes = await NoteData.find({ownerUsername: username})
        return res.json({notes})
    }
    catch(error) {
        return res.json({message:"Internal server error"})
    }
}

module.exports = {getAllNotes}