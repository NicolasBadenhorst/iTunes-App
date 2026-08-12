import axios from "axios";

export const getToken = async (username, password) => {
    try {
        const token = await axios.post("http://localhost:3000/api/login", {
            username,
            password
        });

        return token.data;

    } catch (error) {
        console.error("Token request failed:", error)
    }
}

export const searchMusic = async (term, media) => {

    try {

        const token = localStorage.getItem("token");

        const response = await axios.get("http://localhost:3000/api/search", {
            params: {
                term,
                media
            },
            headers: {
                authorization: `Bearer ${token}`
            }
        });

        return response.data;

    } catch (error) {
        console.error("API request failed:", error);
    }

}