const jwt = require('jsonwebtoken');

const jwtMiddleware = (req, res, next) => {

    try {
        
        // Get the token from the request
        const jwtToken = req.headers['authorization'];

        // Check if a token exists
        if (!jwtToken) {
            res.status(401).json({ message: "Invalid token!" });
            return;
        }

        // Remove "Bearer " from the token
        const tokenExtract = jwtToken.split(' ')[1];

        // Verify the token
        const payload = jwt.verify(tokenExtract, 'HyperionDev');

        // Save the payload for later use
        req.payload = payload;

        // Allow the request to continue
        return next();

    } catch (error) {
        return res.status(401).json({ message: "Invalid or expired token!" });
    }
}

module.exports = {jwtMiddleware};