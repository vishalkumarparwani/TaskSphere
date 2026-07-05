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
})