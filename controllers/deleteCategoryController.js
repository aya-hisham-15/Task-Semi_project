const {CategoryData} = require('../models/Category')
const {NoteData} = require('../models/Note')
const {checkAuth} = require('../utils/checkAuth')

const deleteCategory = async (req,res) => {
    try {
        const{username,token} = req.body;
        const {id} = req.params
        const auth = await checkAuth(username,token)
        if (!auth) {
            return res.status(400).json({message:"Not Authenticated"})
        }
        const category = await CategoryData.findOne({_id: id, ownerUsername: username})
        if (!category) {
            return res.status(404).json({message:"Category not found"})
        }
        const note = await NoteData.findOne({categoryName: category.name})
        if (note) {
            return res.status(400).json({message:"Category in use by notes"})
        }

        await CategoryData.deleteOne({_id: id})
        return res.json({ok: true})
    }
    catch(error) {
    return res.status(500).json({message:"Internal server error"})
    }
}

module.exports = {deleteCategory}