const {CategoryData} = require('../models/Category')
const {checkAuth} = require('../utils/checkAuth')

const createCategory = async (req,res) => {
    try {
        const {username, token, name} = req.body;
        const auth =await checkAuth(username, token)
        if (!auth) {
            return res.status(400).json({message:"Not Authenticated"})
        }
        if (!name) {
            return res.status(400).json({message:"Name required"})
        }
        const exists = await CategoryData.findOne({name,ownerUsername:username})
        if (exists) {
            return res.status(400).json({message:"Category already exists"})
        }
        const Category = new CategoryData({name, ownerUsername:username})

        await Category.save();
        return res.json({message:"Category created successfully"})
    }
    catch(error){
        return res.json({message:"Internal server error"})
    }
}

module.exports = {createCategory}