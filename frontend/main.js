<<<<<<< HEAD
let token = sessionStorage.getItem('token')
if(!token) window.location.replace('login.html')

let taskInput = document.getElementById('taskInput')
let priorityInput = document.getElementById('priorityInput')
let dueDateInput = document.getElementById('dueDateInput')

const addBtn = document.getElementById('addBtn')
const taskList = document.getElementById('taskList')
const completedList = document.getElementById('completedList')
const deletedList = document.getElementById('deletedList')

const dashboardPending = document.getElementById('dashboardRemaining')
const dashboardCompleted = document.getElementById('dashboardCompleted')

const pendingSidebar = document.getElementById('taskCount_sidebar')
const completedSidebar = document.getElementById('taskCompletedCount_sidebar')
const deletedSidebar = document.getElementById('taskDeletedCount_sidebar')

const tasksBtn = document.getElementById('tasksBtn')
const dashboardBtn = document.getElementById('dashboardBtn')
const completedBtn = document.getElementById('completedBtn')
const deletedBtn = document.getElementById('deletedBtn')

let tasksView = document.getElementById('tasksView')
let dashboardView = document.getElementById('dashboardView')
let completedView = document.getElementById('completedView')
let deletedView = document.getElementById('deletedView')

function showView(viewToShow) {
    tasksView.style.display = 'none'
    completedView.style.display = 'none'
    dashboardView.style.display = 'none'
    deletedView.style.display = 'none'
    viewToShow.style.display = 'block'
}

tasksBtn.addEventListener('click', () => showView(tasksView))
completedBtn.addEventListener('click', () => showView(completedView))
dashboardBtn.addEventListener('click', () => showView(dashboardView))
deletedBtn.addEventListener('click', () => showView(deletedView))

showView(tasksView)

async function loadTasks() {
    const response = await fetch('http://127.0.0.1:8000/tasks', {
        headers: {'Authorization': `Bearer ${token}`}
    })
    const tasks = await response.json()

    taskList.innerHTML = ''
    completedList.innerHTML = ''
    deletedList.innerHTML = ''

    const pendingCount = tasks.filter(t => t.status == 'pending').length
    const completedCount = tasks.filter(t => t.status == 'completed').length
    const deletedCount = tasks.filter(t => t.status == 'deleted').length

    dashboardPending.textContent = pendingCount
    dashboardCompleted.textContent = completedCount

    if (pendingSidebar) pendingSidebar.textContent = pendingCount
    if (completedSidebar) completedSidebar.textContent = completedCount
    if (deletedSidebar) deletedSidebar.textContent = deletedCount

    tasks.forEach(task => {
        createTaskElement(task.id, task.text, task.status, task.priority, task.dueDate)
    });
}

loadTasks()

const logoutBtn = document.getElementById('logoutBtn')

logoutBtn.addEventListener('click', () => {
    sessionStorage.removeItem('token')
    window.location.href = 'login.html'
})

addBtn.addEventListener('click', async () => {
    let taskText = taskInput.value
    let priorityText = priorityInput.value
    let dueDateText = dueDateInput.value

    if (taskText == '') {
        alert("Please Enter a task!")
        return
    }
    const response = await fetch('http://127.0.0.1:8000/tasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ text: taskText,
            status: 'pending',
            priority: priorityText ? priorityText : 'Low',
            dueDate: dueDateText })
    })
    const data = await response.json()

    if (data == "Task already exists!") {
        alert("Task already exists!")
        return
    }
    await loadTasks()
    taskInput.value = ''
})

function createTaskElement(id, taskText, status, priority, dueDate) {
    let li = document.createElement('li')
    let today = new Date()

    let completeBtn = document.createElement('button')
    let deleteBtn = document.createElement('button')
    let editBtn = document.createElement('button')
    let priorityText = document.createElement('span')
    let dueDateText = document.createElement('span')

    completeBtn.textContent = "Completed"
    deleteBtn.textContent = "Delete Task"
    editBtn.textContent = 'Edit'
    priorityText.textContent = priority

    if (dueDate) {
        let today = new Date()
        today.setHours(0, 0, 0, 0)

        let due = new Date(dueDate)
        let diff = Math.round((due - today) / (1000 * 60 * 60 * 24))

        if (diff === 0) dueDateText.textContent = 'Due Today'
        else if (diff === 1) dueDateText.textContent = 'Due Tomorrow'
        else if (diff === -1) dueDateText.textContent = 'Due Yesterday'
        else dueDateText.textContent = `Due: ${dueDate}`

        if (diff < 0) dueDateText.style.color = '#dc2626'
    }

    if (priority == 'low') {
        priorityText.classList.add('badge-low')
    } else if (priority == 'medium') {
        priorityText.classList.add('badge-medium')
    } else {
        priorityText.classList.add('badge-high')
    }

    let taskMeta = document.createElement('div')
    taskMeta.classList.add('task-meta')
    taskMeta.appendChild(priorityText)
    taskMeta.appendChild(dueDateText)

    let taskSpan = document.createElement('span')
    taskSpan.textContent = taskText

    let taskActions = document.createElement('div')
    taskActions.classList.add('task-actions')
    taskActions.appendChild(completeBtn)
    taskActions.appendChild(deleteBtn)
    taskActions.appendChild(editBtn)

    let taskMain = document.createElement('div')
    taskMain.classList.add('task-main')
    taskMain.appendChild(taskSpan)
    taskMain.appendChild(taskActions)

    li.appendChild(taskMeta)
    li.appendChild(taskMain)

    completeBtn.addEventListener('click', async () => {
        await fetch(`http://127.0.0.1:8000/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ text: taskText, status: 'completed', priority: priority, dueDate: dueDate })
        })
        await loadTasks()
    })

    deleteBtn.addEventListener('click', async () => {
        await fetch(`http://127.0.0.1:8000/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ text: taskText, status: 'deleted', priority: priority, dueDate: dueDate })
        })
        await loadTasks()
    })

    editBtn.addEventListener('click', async () => {
        let newText = prompt('Edit Task: ', taskText)
        if (!newText) return

        await fetch(`http://127.0.0.1:8000/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ text: newText, status: status, priority: priority, dueDate: dueDate })
        })
        await loadTasks()
    })

    if (status == 'completed') {
        completeBtn.remove()
        editBtn.remove()
        completedList.appendChild(li)
    }
    else if (status == 'deleted') {
        completeBtn.remove()
        deleteBtn.remove()
        editBtn.remove()
        deletedList.appendChild(li)
    }
    else {
        taskList.appendChild(li)
    }
}

const clearDeletedListBtn = document.getElementById('clearDeletedListBtn')

clearDeletedListBtn.addEventListener('click', async () => {

    const response = await fetch('http://127.0.0.1:8000/tasks', {
        headers: {'Authorization': `Bearer ${token}`}
    })
    const tasks = await response.json()

    const deletedTasks = tasks.filter(t => t.status == 'deleted')

    for (let task of deletedTasks) {
        await fetch(`http://127.0.0.1:8000/tasks/${task.id}`, {
            method: 'DELETE',
            headers: {'Authorization': `Bearer ${token}`}
        })
    }
    await loadTasks()
=======
let taskInput = document.getElementById('taskInput')
let priorityInput = document.getElementById('priorityInput')
let dueDateInput = document.getElementById('dueDateInput')

const addBtn = document.getElementById('addBtn')
const taskList = document.getElementById('taskList')
const completedList = document.getElementById('completedList')
const deletedList = document.getElementById('deletedList')

const dashboardPending = document.getElementById('dashboardRemaining')
const dashboardCompleted = document.getElementById('dashboardCompleted')

const pendingSidebar = document.getElementById('taskCount_sidebar')
const completedSidebar = document.getElementById('taskCompletedCount_sidebar')
const deletedSidebar = document.getElementById('taskDeletedCount_sidebar')

const tasksBtn = document.getElementById('tasksBtn')
const dashboardBtn = document.getElementById('dashboardBtn')
const completedBtn = document.getElementById('completedBtn')
const deletedBtn = document.getElementById('deletedBtn')

let tasksView = document.getElementById('tasksView')
let dashboardView = document.getElementById('dashboardView')
let completedView = document.getElementById('completedView')
let deletedView = document.getElementById('deletedView')

function showView(viewToShow) {
    tasksView.style.display = 'none'
    completedView.style.display = 'none'
    dashboardView.style.display = 'none'
    deletedView.style.display = 'none'
    viewToShow.style.display = 'block'
}

tasksBtn.addEventListener('click', () => showView(tasksView))
completedBtn.addEventListener('click', () => showView(completedView))
dashboardBtn.addEventListener('click', () => showView(dashboardView))
deletedBtn.addEventListener('click', () => showView(deletedView))

showView(tasksView)

async function loadTasks() {
    const response = await fetch('http://127.0.0.1:8000/tasks')
    const tasks = await response.json()

    taskList.innerHTML = ''
    completedList.innerHTML = ''
    deletedList.innerHTML = ''

    const pendingCount = tasks.filter(t => t.status == 'pending').length
    const completedCount = tasks.filter(t => t.status == 'completed').length
    const deletedCount = tasks.filter(t => t.status == 'deleted').length

    dashboardPending.textContent = pendingCount
    dashboardCompleted.textContent = completedCount

    if (pendingSidebar) pendingSidebar.textContent = pendingCount
    if (completedSidebar) completedSidebar.textContent = completedCount
    if (deletedSidebar) deletedSidebar.textContent = deletedCount

    tasks.forEach(task => {
        createTaskElement(task.id, task.text, task.status, task.priority, task.dueDate)
    });
}

loadTasks()

addBtn.addEventListener('click', async () => {
    let taskText = taskInput.value
    let priorityText = priorityInput.value
    let dueDateText = dueDateInput.value

    if (taskText == '') {
        alert("Please Enter a task!")
        return
    }
    const response = await fetch('http://127.0.0.1:8000/tasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ text: taskText, status: 'pending', priority: priorityText, dueDate: dueDateText })
    })
    const data = await response.json()

    if (data == "Task already exists!") {
        alert("Task already exists!")
        return
    }
    await loadTasks()
    taskInput.value = ''
})

function createTaskElement(id, taskText, status, priority, dueDate) {
    let li = document.createElement('li')
    let today = new Date()

    let completeBtn = document.createElement('button')
    let deleteBtn = document.createElement('button')
    let editBtn = document.createElement('button')
    let priorityText = document.createElement('span')
    let dueDateText = document.createElement('span')

    completeBtn.textContent = "Completed"
    deleteBtn.textContent = "Delete Task"
    editBtn.textContent = 'Edit'
    priorityText.textContent = priority

    if (dueDate) {
        let today = new Date()
        today.setHours(0, 0, 0, 0)

        let due = new Date(dueDate)
        let diff = Math.round((due - today) / (1000 * 60 * 60 * 24))

        if (diff === 0) dueDateText.textContent = 'Due Today'
        else if (diff === 1) dueDateText.textContent = 'Due Tomorrow'
        else if (diff === -1) dueDateText.textContent = 'Due Yesterday'
        else dueDateText.textContent = `Due: ${dueDate}`

        if (diff < 0) dueDateText.style.color = '#dc2626'
    }

    if (priority == 'low') {
        priorityText.classList.add('badge-low')
    } else if (priority == 'medium') {
        priorityText.classList.add('badge-medium')
    } else {
        priorityText.classList.add('badge-high')
    }

    let taskMeta = document.createElement('div')
    taskMeta.classList.add('task-meta')
    taskMeta.appendChild(priorityText)
    taskMeta.appendChild(dueDateText)

    let taskSpan = document.createElement('span')
    taskSpan.textContent = taskText

    let taskActions = document.createElement('div')
    taskActions.classList.add('task-actions')
    taskActions.appendChild(completeBtn)
    taskActions.appendChild(deleteBtn)
    taskActions.appendChild(editBtn)

    let taskMain = document.createElement('div')
    taskMain.classList.add('task-main')
    taskMain.appendChild(taskSpan)
    taskMain.appendChild(taskActions)

    li.appendChild(taskMeta)
    li.appendChild(taskMain)

    completeBtn.addEventListener('click', async () => {
        await fetch(`http://127.0.0.1:8000/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ text: taskText, status: 'completed', priority: priority, dueDate: dueDate })
        })
        await loadTasks()
    })

    deleteBtn.addEventListener('click', async () => {
        await fetch(`http://127.0.0.1:8000/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ text: taskText, status: 'deleted', priority: priority, dueDate: dueDate })
        })
        await loadTasks()
    })

    editBtn.addEventListener('click', async () => {
        let newText = prompt('Edit Task: ', taskText)
        if (!newText) return

        await fetch(`http://127.0.0.1:8000/tasks/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ text: newText, status: status, priority: priority, dueDate: dueDate })
        })
        await loadTasks()
    })

    if (status == 'completed') {
        completeBtn.remove()
        editBtn.remove()
        completedList.appendChild(li)
    }
    else if (status == 'deleted') {
        completeBtn.remove()
        deleteBtn.remove()
        editBtn.remove()
        deletedList.appendChild(li)
    }
    else {
        taskList.appendChild(li)
    }
}

const clearDeletedListBtn = document.getElementById('clearDeletedListBtn')

clearDeletedListBtn.addEventListener('click', async () => {

    const response = await fetch('http://127.0.0.1:8000/tasks')
    const tasks = await response.json()

    const deletedTasks = tasks.filter(t => t.status == 'deleted')

    for (let task of deletedTasks) {
        await fetch(`http://127.0.0.1:8000/tasks/${task.id}`, {
            method: 'DELETE'
        })
    }
    await loadTasks()
>>>>>>> 1ddf7ea319013a8a43f9841e753f0dae3e7a4089
})