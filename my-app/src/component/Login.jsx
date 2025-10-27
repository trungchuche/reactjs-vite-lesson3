import { useState } from "react";
import Home from "./Logout";

export default function Login() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const handleLogin = () => {
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
    };

    return (
        <div style={{ textAlign: "center" }}>
            {isLoggedIn ? (
                <Home onLogOut={handleLogout} />
            ) : (
                <div>
                    <h1>Please Log In</h1>
                    <button onClick={handleLogin}>Login</button>
                </div>
            )
            }
        </div>
    );
}