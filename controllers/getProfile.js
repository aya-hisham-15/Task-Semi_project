const {UsersData} = require('../models/User')
const {checkAuth} = require('../utils/checkAuth')

const getProfile = async (req,res) => {
    try {
        const {username,token} = req.body
        const auth = await checkAuth(username,token)
        if (!auth) {
            return res.status(400).json({message:"Not Authenticated"})
        }
        const user = await UsersData.findOne({username})
        if (!user) {
            return res.status(400).json({message:"User not found"})
        }

        return res.json({
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            firstName: user.firstName,
            lastName: user.lastName,
            phoneNumber: user.phoneNumber,
            address: user.address
        })
    }
    catch(error) {
        return res.json({message:"Internal server error"})
    }
}

module.exports = {getProfile}