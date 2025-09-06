const {UsersData} = require('../models/User')
const {checkAuth} = require('../utils/checkAuth')

const changeFirstLastName = async (req,res) => {
    try {
        const {username,token,firstName,lastName} = req.body
        const auth = await checkAuth(username,token)
        if (!auth) {
            return res.status(400).json({message:"Not Authenticated"})
        }
        const user = await UsersData.findOne({username})
        if (!user) {
            return res.json({message:"User not found"})
        }
        if (firstName)user.firstName = firstName
        if (lastName)user.lastName = lastName

        await user.save()
        return res.status(200).json({message:"Updated successfully"})
    }
    catch(error) {
        return res.json({message:"Internal server error"})
    }
}

module.exports = {changeFirstLastName}