const routes = {
    '/users': getUsers,
    '/users/:id': getUserById,
    '/login': handleLogin
};

function getUsers() {
    const data = require('./data.json');
    return data.users;
}

function getUserById(id) {
    const data = require('./data.json');
    return data.users.find(user => user.id === id) || null;
}

function handleLogin(username, password) {
    const auth = require('./auth');
    return auth.login(username, password);
}

function handleRequest(path, params) {
    const handler = routes[path];
    if (!handler) {
        return { status: 404, body: 'Not found' };
    }
    return { status: 200, body: handler(params) };
}
