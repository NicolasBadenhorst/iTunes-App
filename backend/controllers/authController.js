const jwt = require('jsonwebtoken');

const login = async (req, res) => {
    try {

        // Get login information from request
        const { username, password } = req.body;

        // Validate the user details
        if (!username) {
            res.status(400).json({ message: "Invalid username!" });
            return;
        }

        if (!password) {
            res.status(400).json({ message: "Invalid password!" });
            return;
        }

        // Creates user JWT token
        const token = jwt.sign(
            {
                username: username
            }, 
            "HyperionDev", 
            {
                algorithm: "HS256"
            }
        );

        // Send token back to frontend
        res.status(200).json({ token });
        
    } catch (error) {
        return res.status(500).json( {message: error.message });
    }
}

module.exports = {login};