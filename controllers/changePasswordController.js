const {UsersData} = require('../models/User')
const {checkAuth} = require('../utils/checkAuth')
const bcrypt = require('bcrypt')

const changePassword = async (req,res) => {
    try {
        const {username, token, oldPassword, newPassword, confirmPassword} = req.body

        const auth = await checkAuth(username, token)
        if (!auth) {
            return res.json({message:"Not Authenticated"})
        }
        if (!oldPassword || !newPassword || !confirmPassword) {
            return res.json({message:"Missing required fields"})
        }
        const getUser = await UsersData.findOne({username})
        if (!getUser) {
            return res.json({message:"User not found"})
        }
        const match = await bcrypt.compare(oldPassword, getUser.password)
        if (!match) {
            return res.json({message:"Old password is incorrect"})
        }
        if (newPassword !== confirmPassword) {
            return res.json({message:"Passwords do not match"})
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10)
        getUser.password = hashedPassword
        await getUser.save()

        return res.json({message:"Updated successfully"})
    }
    catch(error) {
        return res.json({message:"Internal server error"})
    }
}

module.exports = {changePassword}
