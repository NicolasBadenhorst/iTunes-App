const { searchItunes } = require("../services/itunesService");

const searchMedia = async (req, res) => {
    try {

        //Get search term and media from request
        const { term, media } = req.query;

        if (!term) {
            res.status(400).json( { message: "Invalid term entered!" } );
            return;
        }

        // Call the iTunes service and pass the search information
        const result = await searchItunes(term, media);
        res.status(200).json(result);

    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {searchMedia};