import { createBrowserRouter, Navigate } from "react-router-dom";
import { AppLayout } from "../shared/components/AppLayout";
import { LoginPage } from "../features/auth/pages/LoginPage";
import { GamesPage } from "../features/games/pages/GamesPage";
import { HealthPage } from "../features/test/pages/HealthPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            { index: true, element: <Navigate to="/games" replace /> },
            { path: "games", element: <GamesPage /> },
            { path: "health", element: <HealthPage /> },
        ],
    },
    { path: "/login", element: <LoginPage /> },
    { path: "*", element: <div>404</div> },
]);
