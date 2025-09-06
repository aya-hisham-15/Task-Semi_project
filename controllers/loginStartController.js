const {UsersData} = require('../models/User')
const bcrypt = require('bcrypt')
const {SessionData} = require('../models/Session')

const login = async(req,res) => {
    try{
        const {username,password} = req.body;
        if(!username || !password){
            return res.status(400).json({message:"Missing username or password"})
        }
        const getUser = await UsersData.findOne({username}); 
        if(!getUser){
            return res.status(400).json({message:"Username not found"})
        }
        const match = await bcrypt.compare(password,getUser.password);
        if(!match){
            return res.status(400).json({message:"Wrong password"})
        }
        const userSession = await SessionData.findOne({username});
        if(userSession){
            return res.status(400).json({message:"User already logged in"})
        }
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        getUser.otp = otp;
        getUser.otpExpires = Date.now() + 5*60*1000; // 5 minutes
        await getUser.save();

        return res.json({
            message:"OTP has been sent successfully",
            user:{
                username:getUser.username,
                role:getUser.role
            }
        })
    }catch(error){
        console.error(error);
        return res.json({message:"Internal server error"})
    }
}

module.exports = {login};