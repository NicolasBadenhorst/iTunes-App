import { useEffect } from "react";
import Home from "./pages/Home";
import { getToken } from "./services/api";

function App() {

    useEffect(() => {
        const fetchToken = async () => {
            const data = await getToken("test", "test");
            localStorage.setItem("token", data.token);
        }
        fetchToken();
    }, []);

    return (
        <Home />
    );
}

export default App;