const BASE_URL = 'https://jsonplaceholder.typicode.com';

function sortPostsByTitleLength(posts) {
    return posts.sort((a, b) => b.title.length - a.title.length);
}

function sortCommentsByName(comments) {
    return comments.sort((a, b) => a.name.localeCompare(b.name));
}

function filterUserFields(users) {
    return users.map(user => ({
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone
    }));
}

function filterTodosByCompleted(todos) {
    return todos.filter(todo => !todo.completed);
}

function getPostsWithCallback(callback) {
    fetch(`${BASE_URL}/posts`)
        .then(response => response.json())
        .then(posts => {
            const sorted = sortPostsByTitleLength(posts);
            callback(null, sorted);
        })
        .catch(error => callback(error, null));
}

function getCommentsWithCallback(callback) {
    fetch(`${BASE_URL}/comments`)
        .then(response => response.json())
        .then(comments => {
            const sorted = sortCommentsByName(comments);
            callback(null, sorted);
        })
        .catch(error => callback(error, null));
}

function getUsersWithPromise() {
    return fetch(`${BASE_URL}/users`)
        .then(response => response.json())
        .then(users => filterUserFields(users));
}

function getTodosWithPromise() {
    return fetch(`${BASE_URL}/todos`)
        .then(response => response.json())
        .then(todos => filterTodosByCompleted(todos));
}

async function getPostsWithAsync() {
    const response = await fetch(`${BASE_URL}/posts`);
    const posts = await response.json();
    return sortPostsByTitleLength(posts);
}

async function getCommentsWithAsync() {
    const response = await fetch(`${BASE_URL}/comments`);
    const comments = await response.json();
    return sortCommentsByName(comments);
}

async function getUsersWithAsync() {
    const response = await fetch(`${BASE_URL}/users`);
    const users = await response.json();
    return filterUserFields(users);
}

async function getTodosWithAsync() {
    const response = await fetch(`${BASE_URL}/todos`);
    const todos = await response.json();
    return filterTodosByCompleted(todos);
}

async function runAllTests() {
    console.log('=== ТЕСТИРОВАНИЕ КОЛЛБЭКОВ ===');
    
    await new Promise(resolve => {
        getPostsWithCallback((error, posts) => {
            if (error) {
                console.log('/posts ошибка:', error.message);
            } else {
                console.log('/posts успех, первые 2:');
                console.log(posts.slice(0, 2));
            }
            resolve();
        });
    });

    await new Promise(resolve => {
        getCommentsWithCallback((error, comments) => {
            if (error) {
                console.log('/comments ошибка:', error.message);
            } else {
                console.log('/comments успех, первые 2:');
                console.log(comments.slice(0, 2));
            }
            resolve();
        });
    });

    console.log('\n=== ТЕСТИРОВАНИЕ ПРОМИСОВ ===');

    getUsersWithPromise()
        .then(users => {
            console.log('/users успех, первые 2:');
            console.log(users.slice(0, 2));
        })
        .catch(error => console.log('/users ошибка:', error.message));

    await new Promise(resolve => {
        getTodosWithPromise()
            .then(todos => {
                console.log('/todos успех, первые 2:');
                console.log(todos.slice(0, 2));
                resolve();
            })
            .catch(error => {
                console.log('/todos ошибка:', error.message);
                resolve();
            });
    });

    console.log('\n=== ТЕСТИРОВАНИЕ ASYNC/AWAIT ===');
    
    try {
        const posts = await getPostsWithAsync();
        console.log('async /posts успех, первые 2:');
        console.log(posts.slice(0, 2));
    } catch (error) {
        console.log('async /posts ошибка:', error.message);
    }

    try {
        const comments = await getCommentsWithAsync();
        console.log('async /comments успех, первые 2:');
        console.log(comments.slice(0, 2));
    } catch (error) {
        console.log('async /comments ошибка:', error.message);
    }

    try {
        const users = await getUsersWithAsync();
        console.log('async /users успех, первые 2:');
        console.log(users.slice(0, 2));
    } catch (error) {
        console.log('async /users ошибка:', error.message);
    }

    try {
        const todos = await getTodosWithAsync();
        console.log('async /todos успех, первые 2:');
        console.log(todos.slice(0, 2));
    } catch (error) {
        console.log('async /todos ошибка:', error.message);
    }
}

function waitForEnter() {
    return new Promise((resolve) => {
        const readline = require('readline');
        const rl = readline.createInterface({
            input: process.stdin,
            output: process.stdout
        });

        console.log('\nНажмите Enter для выхода...');
        rl.on('line', () => {
            rl.close();
            resolve();
        });
    });
}

async function main() {
    await runAllTests();
    await waitForEnter();
}

main();
