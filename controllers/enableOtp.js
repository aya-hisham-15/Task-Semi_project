const {UsersData} = require('../models/User')
const {checkAuth} = require('../utils/checkAuth')

const enableOtp = async (req,res) => {
    try {
        const {username,token,enableOtp} = req.body
        const auth = await checkAuth(username,token)
        if (!auth) {
            return res.json({message:"Not Authenticated"})
        }
        if (enableOtp === undefined) {
            return res.json({message:"Enable OTP is required"})
        }
        const user = await UsersData.findOne({username})
        if (!user) {
            return res.json({message:"User not found"})
        }

        user.otpEnabled = enableOtp
        await user.save()

        return res.json({message:"Updated successfully"})
    }
    catch(error) {
        return res.json({message:"Internal server error"})
    }
}

module.exports = {enableOtp}