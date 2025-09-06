const {CategoryData} = require('../models/Category')
const {checkAuth} = require('../utils/checkAuth')


const getCategories = async (req,res) => {
    try {
        const{username,token} = req.body;
        const auth = await checkAuth({username,token})
        if (!auth) {
            return res.json({message:"Not Authenticated"})
        }
        const categories = await CategoryData.find({ownerUsername: username})
        return res.json(categories)
    } catch (error) {
        return res.json({message:"Internal server error"})
    }   
}

module.exports = {getCategories}