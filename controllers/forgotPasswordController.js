const {UsersData} = require('../models/User')

const forgotPassword = async (req,res) => {
    try {
        const {email} = req.body;
        if (!email) {
          return res.status(400).json({message:"Email required"}) 
        }
        const getUser = await UsersData.findOne({email});
        if (!getUser) {
            return res.status(400).json({message:"User not found"})
        }
        const randomSix = Math.floor(100000 + Math.random() * 900000).toString();
        getUser.passwordResetToken = randomSix;
        getUser.passwordResetExpires = Date.now() + 10*60*1000; // 10 minutes
        await getUser.save();

        return res.json({message:"Password reset token sent successfully"});
    } catch (error) {
        console.error(error);
        return res.json({message:"Internal server error"})
    }
    
}

module.exports = {forgotPassword}