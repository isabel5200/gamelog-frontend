export const endpoints = {
    auth: {
        login: "/auth/login",
        me: "/auth/me",
    },
    games: {
        list: "/games",
        create: "/games",
        byId: (id: string) => `/games/${id}`,
    },
    test: {
        ping: "/health",
    }
} as const;
