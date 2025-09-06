const {UsersData} = require('../models/User')
const {SessionData} = require('../models/Session')

const loginVerify = async (req,res) =>{
    try{
        const {username,otp} = req.body;
        if (!username || !otp){
            return res.status(400).json({message:"Missing username or OTP"})
        }
        const getUser = await UsersData.findOne({username});
        if(!getUser){
            return res.status(400).json({message:"User not found"})
        }
        if(getUser.otp !== otp || getUser.otpExpires < Date.now()){
            return res.status(401).json({message:"Invalid or expired OTP"})
        }
        getUser.otp = null;
        getUser.otpExpires = null;
        await getUser.save();
        const randomSix = Math.floor(100000 + Math.random() * 900000);

        const newSession = new SessionData({
            username:getUser.username,
            token:randomSix.toString(),
            role:getUser.role
        });
        await newSession.save();

        return res.json({
            message:"Login successful",
            token:randomSix,
            user:{
                username:getUser.username,
                role:getUser.role
            }
        })
    }catch(error){
        return res.status(500).json({message:"Internal server error"})
    }
}

module.exports = {loginVerify}