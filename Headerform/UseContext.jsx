
import React, { useState } from "react";

const Head = () => {
    const [user, setUser] = useState(null);

    const login = () => setUser({ name: "AAA" });
    const logout = () => setUser(null);

    return (
        <>
            <nav>
                <ul>
                    <li>
                        <button onClick={login}>Login</button>
                    </li>
                    <li>
                        <button onClick={logout}>Logout</button>
                    </li>
                </ul>
            </nav>

            <div style={{ marginTop: "20px", textAlign: "center" }}>
                {user ? (
                    <h2>Welcome!</h2>
                ) : (
                    <h2>Logged out!</h2>
                )}
            </div>
        </>
    );
};

export default Head;
