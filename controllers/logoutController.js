const {SessionData} = require('../models/Session')

const logout = async(req,res) => {
    try{
        const {token} = req.body;
        if(!token){
            return res.status(400).json({message:"Missing token"})
        }
        const checkSession = await SessionData.findOne({token});
        if(!checkSession) {
            return res.status(400).json({message:"User not logged in"})
        }
        await SessionData.deleteOne({token});
        return res.json({message:"Logged out successfully"})
    }catch(error) {
        console.error(error);
        return res.json({message:"Error Can't logout"})
    }
}

module.exports={logout}