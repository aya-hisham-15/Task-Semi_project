const {UsersData} = require('../models/User')
const bcrypt = require('bcrypt')

const register = async (req, res) => {
    try { 
        const { username, password, email, firstName, lastName, role } = req.body;
        if (!username || !password || !email || !firstName || !lastName) {
            return res.status(400).json({ message: "Missing required fields (username, password, email)" });
        }

        if (!role) {
            role = "user"
        }
        const checkUser = await UsersData.findOne({ username });
        if (checkUser) {
            return res.status(400).json({ message: "Username already exists" });
        }
        if (password.length < 8) {
            return res.status(400).json({ message: "Password must be at least 8 characters" });
        }
        const hashPassword = await bcrypt.hash(password, 10);

        const addUser = new UsersData({
            username,
            password: hashPassword,
            email,
            firstName,
            lastName,
            role,
        });

        await addUser.save();

        return res.json({ message: "User registered successfully" });

    } catch (error) {
        return res.status(500).json({ message: "Error" });
    }
};

module.exports = {register}