let token = sessionStorage.getItem('token')
if (!token) window.location.replace('login.html')

window.currentTheme = window.currentTheme || 'dark'

function toggleAppTheme() {
    window.currentTheme = window.currentTheme === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', window.currentTheme)

    const themeIcon = document.getElementById('themeIcon')
    if (themeIcon) {
        themeIcon.setAttribute('data-lucide', window.currentTheme === 'dark' ? 'sun' : 'moon')
        if (typeof lucide !== 'undefined') lucide.createIcons()
    }
}

if (typeof lucide !== 'undefined') lucide.createIcons()

const taskInput = document.getElementById('taskInput')
const priorityInput = document.getElementById('priorityInput')
const dueDateInput = document.getElementById('dueDateInput')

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
const aiBtn = document.getElementById('aiBtn')

const tasksView = document.getElementById('tasksView')
const dashboardView = document.getElementById('dashboardView')
const completedView = document.getElementById('completedView')
const deletedView = document.getElementById('deletedView')
const aiView = document.getElementById('AIView')

const aiModel = document.getElementById('aiModel')
const chatMessages = document.getElementById('chatMessages')
const messageInput = document.getElementById('messageInput')
const sendBtn = document.getElementById('sendBtn')

const highPriorityCount = document.getElementById("highPriorityCount")
const mediumPriorityCount = document.getElementById("mediumPriorityCount")
const lowPriorityCount = document.getElementById("lowPriorityCount")
const dailyTip = document.getElementById("dailyTip")

const ollamaInfoBtn = document.getElementById('ollamaInfoBtn')
const ollamaInfoPanel = document.getElementById('ollamaInfoPanel')
const closeOllamaInfo = document.getElementById('closeOllamaInfo')

if (ollamaInfoBtn && ollamaInfoPanel) {
    ollamaInfoBtn.addEventListener('click', () => {
        ollamaInfoPanel.classList.toggle('open')
    })
}

if (closeOllamaInfo && ollamaInfoPanel) {
    closeOllamaInfo.addEventListener('click', () => {
        ollamaInfoPanel.classList.remove('open')
    })
}

const themeToggleBtn = document.getElementById('themeToggleBtn')
if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleAppTheme)

function showView(viewToShow) {
    const views = [tasksView, completedView, dashboardView, deletedView, aiView]
    views.forEach(v => { if (v) v.style.display = 'none' })
    if (viewToShow) viewToShow.style.display = 'block'
}

if (tasksBtn) tasksBtn.addEventListener('click', () => showView(tasksView))
if (completedBtn) completedBtn.addEventListener('click', () => showView(completedView))
if (dashboardBtn) dashboardBtn.addEventListener('click', () => showView(dashboardView))
if (deletedBtn) deletedBtn.addEventListener('click', () => showView(deletedView))
if (aiBtn) aiBtn.addEventListener('click', () => showView(aiView))

showView(dashboardView)

function addMessage(message, type) {
    if (!chatMessages) return

    const div = document.createElement('div')
    div.className = type

    if (type === 'ai-message') {
        const content = document.createElement('div')
        content.className = 'ai-markdown'
        content.innerHTML = marked.parse(message)

        content.querySelectorAll('pre').forEach(pre => {
            const wrapper = document.createElement('div')
            wrapper.className = 'code-wrapper'
            pre.parentNode.insertBefore(wrapper, pre)
            wrapper.appendChild(pre)
        })

        content.querySelectorAll('table').forEach(table => {
            const wrapper = document.createElement('div')
            wrapper.className = 'table-wrapper'
            table.parentNode.insertBefore(wrapper, table)
            wrapper.appendChild(table)
        })

        div.appendChild(content)
    } else {
        div.textContent = message
    }

    chatMessages.appendChild(div)
    chatMessages.scrollTop = chatMessages.scrollHeight
}

let conversationHistory = []

async function sendMessage() {
    if (!messageInput || !aiModel) return
    let message = messageInput.value.trim()
    if (!message) return

    addMessage(message, 'user-message')
    messageInput.value = ''
    conversationHistory.push({ role: 'user', content: message })

    let thinkingDiv = document.createElement('div')
    thinkingDiv.classList.add('ai-message')
    thinkingDiv.textContent = 'Thinking...'
    chatMessages.appendChild(thinkingDiv)
    chatMessages.scrollTop = chatMessages.scrollHeight

    let selectedOption = aiModel.options[aiModel.selectedIndex]
    let provider = selectedOption.dataset.provider
    let model = selectedOption.value

    try {
        let response = await fetch('http://127.0.0.1:8000/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                provider: provider,
                model: model,
                messages: conversationHistory
            })
        })
        let data = await response.json()
        thinkingDiv.remove()
        let replyText = data.response || data.message || "No response"
        addMessage(replyText, 'ai-message')
        conversationHistory.push({ role: 'assistant', content: replyText })
    } catch (error) {
        thinkingDiv.remove()
        addMessage("Error connecting to AI server", 'ai-message')
    }
}

if (sendBtn) sendBtn.addEventListener('click', sendMessage)

if (messageInput) {
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === "Enter") sendMessage()
    })
}

async function loadTasks() {
    const response = await fetch('http://127.0.0.1:8000/tasks', {
        headers: { 'Authorization': `Bearer ${token}` }
    })
    const tasks = await response.json()

    if (taskList) taskList.innerHTML = ''
    if (completedList) completedList.innerHTML = ''
    if (deletedList) deletedList.innerHTML = ''

    const pendingCount = tasks.filter(t => t.status == 'pending').length
    const completedCount = tasks.filter(t => t.status == 'completed').length
    const deletedCount = tasks.filter(t => t.status == 'deleted').length

    const highCount = tasks.filter(t => t.priority === "high" && t.status === "pending").length
    const mediumCount = tasks.filter(t => t.priority === "medium" && t.status === "pending").length
    const lowCount = tasks.filter(t => t.priority === "low" && t.status === "pending").length

    if (highPriorityCount) highPriorityCount.textContent = highCount
    if (mediumPriorityCount) mediumPriorityCount.textContent = mediumCount
    if (lowPriorityCount) lowPriorityCount.textContent = lowCount

    if (dashboardPending) dashboardPending.textContent = pendingCount
    if (dashboardCompleted) dashboardCompleted.textContent = completedCount

    if (pendingSidebar) pendingSidebar.textContent = pendingCount
    if (completedSidebar) completedSidebar.textContent = completedCount
    if (deletedSidebar) deletedSidebar.textContent = deletedCount

    tasks.forEach(task => {
        createTaskElement(task.id, task.text, task.status, task.priority, task.dueDate)
    })
    if (taskList && pendingCount === 0) {
        taskList.innerHTML = '<li class="empty-state">No tasks yet, add one above to get started.</li>'
    }
    if (completedList && completedCount === 0) {
        completedList.innerHTML = '<li class="empty-state">Nothing completed yet.</li>'
    }
    if (deletedList && deletedCount === 0) {
        deletedList.innerHTML = '<li class="empty-state">Deleted tasks will show up here.</li>'
    }

    if (typeof lucide !== 'undefined') lucide.createIcons()
}

loadTasks()

const logoutBtn = document.getElementById('logoutBtn')
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        sessionStorage.removeItem('token')
        window.location.href = 'login.html'
    })
}

if (addBtn) {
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
            body: JSON.stringify({
                text: taskText,
                status: 'pending',
                priority: priorityText ? priorityText : 'Low',
                dueDate: dueDateText
            })
        })
        const data = await response.json()

        if (data == "Task already exists!") {
            alert("Task already exists!")
            return
        }
        await loadTasks()
        taskInput.value = ''
    })
}

function createTaskElement(id, taskText, status, priority, dueDate) {
    let li = document.createElement('li')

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

const newQuoteBtn = document.getElementById('newQuoteBtn')

if (newQuoteBtn && dailyTip) {
    newQuoteBtn.addEventListener('click', () => {
        const randomIndex = Math.floor(Math.random() * tips.length)
        dailyTip.textContent = tips[randomIndex]
    })
}

const tips = [
    "The deadline doesn't care about your potential; it only counts what is finished.",
    "A seed rests in total darkness long before it breaks through the earth. Give your work time.",
    "Unfinished tasks are ghost debts—they pay no interest, but they consume your peace.",
    "Focus isn't about working harder; it's about choosing which fires to let burn.",
    "The clock ticks with equal indifference whether you are creating or hesitating.",
    "Rest is not a reward for completing your work; it is the fuel that makes it possible.",
    "Inaction is still a decision—it is simply handing your momentum over to entropy.",
    "Even the longest marathon is just a collection of quiet, repetitive single steps.",
    "Your future self is living with the consequences of what you decide to skip today.",
    "A clean desk cannot fix a cluttered priorities list, but it gives your minds room to breathe.",
    "The mountain doesn't move because you respect it; it moves when you break the first rock.",
    "Forgive yesterday's slow pace. Today is an entirely fresh canvas.",
    "Busy is a trap of your own design; impact is the only metric that survives.",
    "Roots grow down in silence long before the leaves show up to catch the sun.",
    "No one remembers the elegance of an idea that stayed buried in your draft folder.",
    "Small consistency will always beat sporadic bursts of frantic brilliance.",
    "Comfort is a warm bath that slowly freezes while you wait for inspiration.",
    "You don't need to feel ready to begin; momentum arrives after you start moving.",
    "The horizon doesn't pull you forward—you have to carry your own weight toward it.",
    "Be gentle with your focus today. A bruised muscle still heals if given direction.",
    "Perfectionism is just fear wearing a tailored suit to keep you from shipping.",
    "The fire in the hearth only burns as long as someone remembers to add wood.",
    "An open loop in your mind burns fuel even when the engine is idling.",
    "Storms clean the air. A high-stress hour can leave space for clarity if you let it reset.",
    "The page remains blank out of spite until you put down the first flawed sentence.",
    "You are allowed to slow down without giving up the entire journey.",
    "Time strips away every excuse until only the output remains standing.",
    "Care for your future self like a friend—finish the task so they don't have to carry it.",
    "The tide does not negotiate with the shore, and your goals will not negotiate with delay.",
    "One clear priority today is worth more than ten half-finished promises."
]

if (dailyTip) {
    const day = new Date().getDate()
    dailyTip.textContent = tips[day % tips.length]
}

const clearDeletedListBtn = document.getElementById('clearDeletedListBtn')

if (clearDeletedListBtn) {
    clearDeletedListBtn.addEventListener('click', async () => {
        const response = await fetch('http://127.0.0.1:8000/tasks', {
            headers: { 'Authorization': `Bearer ${token}` }
        })
        const tasks = await response.json()
        const deletedTasks = tasks.filter(t => t.status == 'deleted')

        for (let task of deletedTasks) {
            await fetch(`http://127.0.0.1:8000/tasks/${task.id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            })
        }
        await loadTasks()
    })
}