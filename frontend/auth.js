<<<<<<< HEAD
let loginToggle = document.getElementById('loginToggle')
let registerToggle = document.getElementById('registerToggle')
let submitBtn = document.getElementById('submitBtn')
let usernameInput = document.getElementById('usernameInput')
let passwordInput = document.getElementById('passwordInput')
let message = document.getElementById('message')

let isLogin = true

loginToggle.addEventListener('click', () => {
    registerToggle.classList.remove('active')
    loginToggle.classList.add('active')
    submitBtn.textContent = 'Login'
    isLogin = true

})

registerToggle.addEventListener('click', () => {
    loginToggle.classList.remove('active')
    registerToggle.classList.add('active')
    submitBtn.textContent = 'Register'
    isLogin = false
})


submitBtn.addEventListener('click', async () => {
    message.textContent = '';
    message.className = '';

    try {
        if (isLogin) {
            const response = await fetch('http://127.0.0.1:8000/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: usernameInput.value, password: passwordInput.value })
            })
            const data = await response.json()

            if (!response.ok) {
                message.textContent = data.detail
                return
            }
            sessionStorage.setItem('token', data.token)
            window.location.href = 'index.html'
        }

        else {
            const response = await fetch('http://127.0.0.1:8000/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: usernameInput.value, password: passwordInput.value })
            })
            const data = await response.json()

            if (!response.ok) {
                message.textContent = data.detail
                return
            }
            message.style.color = "#10b981";
            message.textContent = "Registration successful! Logging in...";

            const loginResponse = await fetch('http://127.0.0.1:8000/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username: usernameInput.value, password: passwordInput.value })
            })
            const loginData = await loginResponse.json()

            if (!loginResponse.ok) {
                message.textContent = loginData.detail
                return
            }
            sessionStorage.setItem('token', loginData.token)
            window.location.href = 'index.html'
        }
    } catch (error) {
        console.error("Connection error details:", error);
        message.style.color = "#ef4444";
        message.textContent = "Could not connect to the server. Ensure the backend is running and matches your CORS port (5500).";
    }
=======
let loginToggle = document.getElementById('loginToggle')
let registerToggle = document.getElementById('registerToggle')
let submitBtn = document.getElementById('submitBtn')
let usernameInput = document.getElementById('usernameInput')
let passwordInput = document.getElementById('passwordInput')
let message = document.getElementById('message')

let isLogin = true

loginToggle.addEventListener('click', () => {
    registerToggle.classList.remove('active')
    loginToggle.classList.add('active')
    submitBtn.textContent = 'Login'
    isLogin = true

})


registerToggle.addEventListener('click', () => {
    loginToggle.classList.remove('active')
    registerToggle.classList.add('active')
    submitBtn.textContent = 'Register'
    isLogin = false
})


submitBtn.addEventListener('click', async () => {
    if(isLogin) {
        const response = await fetch('http://127.0.0.1:8000/login', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({username: usernameInput.value, password: passwordInput.value})
        })
        const data = await response.json()

        if(!response.ok) {
            message.textContent = data.detail
            return
        }
        sessionStorage.setItem('token', data.token)
        window.location.href = 'index.html'
    }

    else {
        const response = await fetch('http://127.0.0.1:8000/register', {
            method: 'POST',
            headers: ({'Content-Type': 'application/json'}),
            body: JSON.stringify({username: usernameInput.value, password: passwordInput.value})
        })
        const data = await response.json()

        if(!response.ok) {
            message.textContent = data.detail
            return
        }
        sessionStorage.setItem('token', data.token)
        window.location.href = 'index.html'
    }
>>>>>>> 1ddf7ea319013a8a43f9841e753f0dae3e7a4089
})