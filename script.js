document.addEventListener('DOMContentLoaded', () => {
    // --- DATA STRUCTURES & STATE ---
    const createNode = (name) => ({ name, time: new Date().toLocaleTimeString() });

    const events = {
        'tech-conf': {
            name: "Tech Conference 2025",
            date: "October 26-28, 2025",
            location: "Silicon Valley, CA",
            maxRegistrations: 10,  // Changed limit
            maxPriority: 5,        // Changed limit
            queue: [createNode('Alice Johnson'), createNode('Bob Williams'), createNode('Charlie Brown')],
            stack: [createNode('Diana Prince'), createNode('Clark Kent')],
            waitingList: [createNode('Bruce Wayne')]
        },
        'music-fest': {
            name: "Indie Music Festival",
            date: "September 19-21, 2025",
            location: "Goa, India",
            maxRegistrations: 10, // Changed limit
            maxPriority: 5,       // Changed limit
            queue: [createNode('Eve Adams'), createNode('Frank Miller'), createNode('Grace Lee')],
            stack: [createNode('Heidi Turner'), createNode('Ivan Petrov')],
            waitingList: [createNode('Judy Alvarez'), createNode('Kenji Tanaka')]
        },
        'art-workshop': {
            name: "Modern Art Workshop",
            date: "November 15, 2025",
            location: "Paris, France",
            maxRegistrations: 10,  // Changed limit
            maxPriority: 5,        // Changed limit
            queue: [createNode('Laura Croft'), createNode('Mike Tyson'), createNode('Nancy Drew')],
            stack: [createNode('Olivia Green')],
            waitingList: []
        }
    };
    let currentEventId = null;

    // --- DOM ELEMENT REFERENCES ---
    const eventSelector = document.getElementById('event-selector');
    const managementPanel = document.getElementById('management-panel');
    const currentEventTitle = document.getElementById('current-event-title');
    const nameInput = document.getElementById('participant-name');
    const searchInput = document.getElementById('search-name');
    const removeInput = document.getElementById('remove-name');
    const notificationContainer = document.getElementById('notification-container');
    
    // Buttons
    const registerBtn = document.getElementById('register-btn');
    const priorityRegisterBtn = document.getElementById('priority-register-btn');
    const cancelBtn = document.getElementById('cancel-btn');
    const popBtn = document.getElementById('pop-btn');
    const searchBtn = document.getElementById('search-btn');
    const removeBtn = document.getElementById('remove-btn');

    // --- NOTIFICATION SYSTEM ---
    const showNotification = (message, type = 'info') => {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notificationContainer.appendChild(notification);
        setTimeout(() => {
            notification.remove();
        }, 4500);
    };

    // --- LOGIC FUNCTIONS ---
    const enqueue = (eventId, name) => {
        const event = events[eventId];
        if (event.queue.some(p => p.name.toLowerCase() === name.toLowerCase()) || 
            event.stack.some(p => p.name.toLowerCase() === name.toLowerCase()) ||
            event.waitingList.some(p => p.name.toLowerCase() === name.toLowerCase())) {
            showNotification(`${name} is already in a list.`, 'error');
            return;
        }
        const newNode = createNode(name);
        if (event.queue.length < event.maxRegistrations) {
            event.queue.push(newNode);
            showNotification(`Registered: ${name} for ${event.name}`, 'success');
        } else {
            event.waitingList.push(newNode);
            showNotification(`Event full. Added ${name} to waiting list.`, 'info');
        }
        updateDisplay(eventId);
    };

    const dequeue = (eventId) => {
        const event = events[eventId];
        if (event.queue.length === 0) {
            showNotification("Registration queue is empty!", 'error');
            return;
        }
        const removed = event.queue.shift();
        showNotification(`Cancelled registration for: ${removed.name}`, 'info');
        if (event.waitingList.length > 0) {
            const promoted = event.waitingList.shift();
            event.queue.push(promoted);
            showNotification(`Moved from waiting list: ${promoted.name}`, 'success');
        }
        updateDisplay(eventId);
    };

    const push = (eventId, name) => {
        const event = events[eventId];
        if (event.stack.length >= event.maxPriority) {
            showNotification(`Priority list is full! Cannot add ${name}.`, 'error');
            return;
        }
        if (event.queue.some(p => p.name.toLowerCase() === name.toLowerCase()) || 
            event.stack.some(p => p.name.toLowerCase() === name.toLowerCase()) ||
            event.waitingList.some(p => p.name.toLowerCase() === name.toLowerCase())) {
            showNotification(`${name} is already in a list.`, 'error');
            return;
        }
        event.stack.push(createNode(name));
        showNotification(`Priority Registered: ${name}`, 'success');
        updateDisplay(eventId);
    };

    const pop = (eventId) => {
        const event = events[eventId];
        if (event.stack.length === 0) {
            showNotification("Priority list is empty!", 'error');
            return;
        }
        const removed = event.stack.pop();
        showNotification(`Removed from priority: ${removed.name}`, 'info');
        updateDisplay(eventId);
    };

    const search = (eventId, name) => {
        const event = events[eventId];
        const query = name.toLowerCase();
        if (event.queue.some(p => p.name.toLowerCase() === query)) {
            showNotification(`${name} found in the Main Registration List.`, 'info');
            return;
        }
        if (event.stack.some(p => p.name.toLowerCase() === query)) {
            showNotification(`${name} found in the Priority List.`, 'info');
            return;
        }
        if (event.waitingList.some(p => p.name.toLowerCase() === query)) {
            showNotification(`${name} found in the Waiting List.`, 'info');
            return;
        }
        showNotification(`${name} not found in any list for this event.`, 'error');
    };

    const removeParticipant = (eventId, name) => {
        const event = events[eventId];
        const query = name.toLowerCase();
        let wasRemoved = false;
        
        let index = event.queue.findIndex(p => p.name.toLowerCase() === query);
        if (index !== -1) {
            event.queue.splice(index, 1);
            showNotification(`Removed ${name} from the Main Queue.`, 'success');
            if (event.waitingList.length > 0) {
                const promoted = event.waitingList.shift();
                event.queue.push(promoted);
                showNotification(`Moved from waiting list: ${promoted.name}`, 'info');
            }
            wasRemoved = true;
        }

        if (!wasRemoved) {
            index = event.stack.findIndex(p => p.name.toLowerCase() === query);
            if (index !== -1) {
                event.stack.splice(index, 1);
                showNotification(`Removed ${name} from the Priority List.`, 'success');
                wasRemoved = true;
            }
        }
        
        if (!wasRemoved) {
            index = event.waitingList.findIndex(p => p.name.toLowerCase() === query);
            if (index !== -1) {
                event.waitingList.splice(index, 1);
                showNotification(`Removed ${name} from the Waiting List.`, 'success');
                wasRemoved = true;
            }
        }

        if (wasRemoved) {
            updateDisplay(eventId);
        } else {
            showNotification(`${name} was not found in any list.`, 'error');
        }
    };

    // --- DISPLAY & UI FUNCTIONS ---
    const renderList = (listId, list) => {
        const listElement = document.getElementById(listId);
        const placeholder = listElement.querySelector('.empty-placeholder');
        
        listElement.querySelectorAll('li:not(.empty-placeholder)').forEach(li => li.remove());

        if (list.length === 0) {
            placeholder.classList.remove('hidden');
        } else {
            placeholder.classList.add('hidden');
            list.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `${item.name} <span class="timestamp">${item.time}</span>`;
                listElement.appendChild(li);
            });
        }
    };
    
    const updateDisplay = (eventId) => {
        const event = events[eventId];
        renderList('main-queue', event.queue);
        renderList('priority-stack', event.stack.slice().reverse());
        renderList('waiting-list', event.waitingList);
        
        document.getElementById('queue-count').textContent = event.queue.length;
        document.getElementById('queue-max').textContent = event.maxRegistrations;
        document.getElementById('stack-count').textContent = event.stack.length;
        document.getElementById('stack-max').textContent = event.maxPriority;
        document.getElementById('waiting-count').textContent = event.waitingList.length;
    };

    const initializeEventSelector = () => {
        for (const eventId in events) {
            const event = events[eventId];
            const card = document.createElement('div');
            card.className = 'event-card';
            card.dataset.eventId = eventId;
            card.innerHTML = `<h3>${event.name}</h3>
                              <p class="details">📅 ${event.date}<br>📍 ${event.location}</p>`;
            card.addEventListener('click', () => selectEvent(eventId));
            eventSelector.appendChild(card);
        }
    };

    const selectEvent = (eventId) => {
        currentEventId = eventId;
        document.querySelectorAll('.event-card').forEach(card => {
            card.classList.toggle('active', card.dataset.eventId === eventId);
        });
        managementPanel.classList.remove('hidden');
        currentEventTitle.textContent = events[eventId].name;
        updateDisplay(eventId);
    };

    // --- EVENT LISTENERS ---
    const handleRegistration = (handler) => {
        const name = nameInput.value.trim();
        if (name && currentEventId) {
            handler(currentEventId, name);
            nameInput.value = '';
        } else if (!name) {
            showNotification("Please enter a name.", 'error');
        }
    };

    registerBtn.addEventListener('click', () => handleRegistration(enqueue));
    priorityRegisterBtn.addEventListener('click', () => handleRegistration(push));
    cancelBtn.addEventListener('click', () => currentEventId && dequeue(currentEventId));
    popBtn.addEventListener('click', () => currentEventId && pop(currentEventId));
    
    searchBtn.addEventListener('click', () => {
        const name = searchInput.value.trim();
        if (name && currentEventId) {
            search(currentEventId, name);
        } else if (!name) {
            showNotification("Please enter a name to search.", 'error');
        }
    });

    removeBtn.addEventListener('click', () => {
        const name = removeInput.value.trim();
        if (name && currentEventId) {
            removeParticipant(currentEventId, name);
            removeInput.value = '';
        } else if (!name) {
            showNotification("Please enter a name to remove.", 'error');
        }
    });

    // --- INITIALIZATION ---
    initializeEventSelector();
});