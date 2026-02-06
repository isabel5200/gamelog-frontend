import { Outlet, Link } from "react-router-dom";

export function AppLayout() {
    return (
        <div style={{ fontFamily: "system-ui", padding: 16 }}>
            <header
                style={{
                    display: "flex",
                    gap: 12,
                    alignItems: "center",
                    marginBottom: 16,
                }}
            >
                <h1 style={{ margin: 0, fontSize: 20 }}>GameLog</h1>
                <nav style={{ display: "flex", gap: 10 }}>
                    <Link to="/games">Games</Link>
                    <Link to="/login">Login</Link>
                </nav>
            </header>

            <main>
                <Outlet />
            </main>
        </div>
    );
}
