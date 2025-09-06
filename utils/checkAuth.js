const {SessionData} = require('../models/Session')

const checkAuth = async (username, token) => {
    if (!username || !token) {
        return null
    }
    const session = await SessionData.findOne({username, token})
    return session
}

module.exports = {checkAuth}
