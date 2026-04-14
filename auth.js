function isAuthenticated(user) {
    return user && user.token && !isTokenExpired(user.token);
}

function isTokenExpired(token) {
    const expiry = token.expiresAt;
    return Date.now() > expiry;
}

function login(username, password) {
    // Placeholder: would call an API in a real app
    return {
        username: username,
        token: {
            value: 'dummy-token-' + Date.now(),
            expiresAt: Date.now() + 3600000
        }
    };
}

function logout(user) {
    user.token = null;
    return user;
}
