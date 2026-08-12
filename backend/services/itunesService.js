const axios = require("axios");

const searchItunes = async (term, media) => {
    try {

        //Creates API iTunes request
        const response = await axios.get("https://itunes.apple.com/search", {
            params: {
                term,
                media
            }
        });

        return response.data;

    } catch (error) {
        throw error;
    }
};

module.exports = { searchItunes };