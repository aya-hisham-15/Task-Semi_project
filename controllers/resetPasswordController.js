const {UsersData} = require('../models/User')
const bcrypt = require('bcrypt')

const resetPassword = async (req,res) => {
    try {
        const {passwordResetToken} = req.query
        const {newPassword} = req.body

        if (!passwordResetToken || !newPassword) {
            return res.status(400).json({message:"Password and reset token are required"})
        }

        const getUser = await UsersData.findOne({passwordResetToken})
        if (!getUser) {
            return res.status(400).json({message:"User not found"})
        }

        if (getUser.passwordResetExpires < Date.now()) {
            return res.status(400).json({message:"Invalid or expired reset token"})
        }

        const hashPassword = await bcrypt.hash(newPassword,10)
        getUser.password = hashPassword
        getUser.passwordResetToken = null
        getUser.passwordResetExpires = null

        await getUser.save()

        return res.json({message:"Password reset successful"})
    }
    catch(error) {
        return res.status(500).json({message:"Internal server error"})
    }
}

module.exports = {resetPassword}