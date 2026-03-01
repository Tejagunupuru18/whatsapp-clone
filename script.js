// Utility functions for phone number handling
const phoneUtils = {
    formatPhoneNumber: function(phone) {
        // Remove all non-numeric characters
        const cleaned = phone.replace(/\D/g, '');
        
        // Check if it's a valid phone number (10-15 digits)
        if (cleaned.length < 10 || cleaned.length > 15) {
            return phone; // Return original if invalid
        }
        
        // Format based on length
        if (cleaned.length === 10) {
            // US format: (XXX) XXX-XXXX
            return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`;
        } else if (cleaned.length === 11 && cleaned.startsWith('1')) {
            // US format with country code: +1 (XXX) XXX-XXXX
            return `+1 (${cleaned.slice(1, 4)}) ${cleaned.slice(4, 7)}-${cleaned.slice(7)}`;
        } else if (cleaned.length > 11) {
            // International format: +XXX XXX XXX XXXX
            const countryCode = cleaned.slice(0, cleaned.length - 10);
            const mainNumber = cleaned.slice(-10);
            return `+${countryCode} (${mainNumber.slice(0, 3)}) ${mainNumber.slice(3, 6)}-${mainNumber.slice(6)}`;
        }
        
        return phone;
    },
    
    validatePhoneNumber: function(phone) {
        const cleaned = phone.replace(/\D/g, '');
        return cleaned.length >= 10 && cleaned.length <= 15;
    },
    
    extractCountryCode: function(phone) {
        const cleaned = phone.replace(/\D/g, '');
        if (cleaned.length === 11 && cleaned.startsWith('1')) {
            return '+1';
        } else if (cleaned.length > 11) {
            const countryCode = cleaned.slice(0, cleaned.length - 10);
            return `+${countryCode}`;
        }
        return '+1'; // Default to US
    }
};

// WhatsApp Clone JavaScript

class WhatsAppClone {
    constructor() {
        this.currentChatId = 1;
        this.chats = {
            1: {
                name: 'John Doe',
                phone: '+1234567890',
                formattedPhone: '+1 234-567-890',
                avatar: 'https://picsum.photos/seed/contact1/50/50.jpg',
                status: 'Online',
                messages: [
                    { id: 1, text: 'Hi there!', sent: true, time: '10:25 AM' },
                    { id: 2, text: 'Hey, how are you doing?', sent: false, time: '10:30 AM' },
                    { id: 3, text: "I'm doing great! Just working on a new project.", sent: true, time: '10:32 AM' },
                    { id: 4, text: 'That sounds interesting! What kind of project?', sent: false, time: '10:33 AM' }
                ]
            },
            2: {
                name: 'Jane Smith',
                phone: '+1987654321',
                formattedPhone: '+1 987-654-321',
                avatar: 'https://picsum.photos/seed/contact2/50/50.jpg',
                status: 'Offline',
                messages: [
                    { id: 1, text: 'Hey! Are we still on for tomorrow?', sent: false, time: 'Yesterday' },
                    { id: 2, text: 'Yes, absolutely! Looking forward to it.', sent: true, time: 'Yesterday' },
                    { id: 3, text: 'See you tomorrow!', sent: false, time: 'Yesterday' }
                ]
            },
            3: {
                name: 'Group Chat',
                phone: 'group',
                formattedPhone: '3 members',
                avatar: 'https://picsum.photos/seed/contact3/50/50.jpg',
                status: '3 members',
                messages: [
                    { id: 1, text: 'Mike: Hey everyone!', sent: false, time: '2:00 PM' },
                    { id: 2, text: 'Sarah: Hi Mike!', sent: false, time: '2:05 PM' },
                    { id: 3, text: 'Mike: Anyone up for coffee later?', sent: false, time: '2:10 PM' },
                    { id: 4, text: 'Great idea!', sent: false, time: '2:15 PM' }
                ]
            }
        };
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.loadChat(this.currentChatId);
        this.scrollToBottom();
    }
    
    setupEventListeners() {
        // New chat button
        const newChatBtn = document.querySelector('.action-btn[title="New Chat"]');
        newChatBtn.addEventListener('click', () => this.openNewChatModal());
        
        // Chat item clicks
        document.querySelectorAll('.chat-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const chatId = parseInt(e.currentTarget.dataset.chatId);
                this.switchChat(chatId);
            });
        });
        
        // Message input
        const messageInput = document.querySelector('.message-input');
        const sendBtn = document.querySelector('.send-btn');
        
        sendBtn.addEventListener('click', () => this.sendMessage());
        
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Search functionality
        const searchInput = document.querySelector('.search-input');
        searchInput.addEventListener('input', (e) => {
            this.filterChats(e.target.value);
        });
        
        // Mobile menu toggle (if needed)
        if (window.innerWidth <= 768) {
            this.setupMobileView();
        }
        
        window.addEventListener('resize', () => {
            if (window.innerWidth <= 768) {
                this.setupMobileView();
            }
        });
    }
    
    switchChat(chatId) {
        // Update active chat in sidebar
        document.querySelectorAll('.chat-item').forEach(item => {
            item.classList.remove('active');
        });
        document.querySelector(`[data-chat-id="${chatId}"]`).classList.add('active');
        
        // Update current chat
        this.currentChatId = chatId;
        this.loadChat(chatId);
        
        // Remove unread count
        const chatItem = document.querySelector(`[data-chat-id="${chatId}"]`);
        const unreadCount = chatItem.querySelector('.unread-count');
        if (unreadCount) {
            unreadCount.remove();
        }
        
        // Mobile view: hide sidebar and show chat
        if (window.innerWidth <= 768) {
            document.querySelector('.sidebar').classList.remove('active');
        }
    }
    
    loadChat(chatId) {
        const chat = this.chats[chatId];
        if (!chat) return;
        
        // Update chat header
        document.querySelector('.chat-header .contact-name').textContent = chat.name;
        document.querySelector('.chat-header .contact-avatar').src = chat.avatar;
        document.querySelector('.chat-header .contact-status').textContent = chat.status;
        
        // Update phone number in chat header
        const headerPhone = document.querySelector('.chat-header .contact-phone');
        if (headerPhone) {
            headerPhone.textContent = chat.formattedPhone;
        }
        
        // Update sidebar chat item avatar and phone
        const chatItem = document.querySelector(`[data-chat-id="${chatId}"]`);
        chatItem.querySelector('.contact-avatar').src = chat.avatar;
        
        const sidebarPhone = chatItem.querySelector('.contact-phone');
        if (sidebarPhone) {
            sidebarPhone.textContent = chat.formattedPhone;
        }
        
        // Load messages
        this.renderMessages(chat.messages);
    }
    
    renderMessages(messages) {
        const messagesContainer = document.querySelector('.messages-container');
        messagesContainer.innerHTML = '';
        
        messages.forEach(message => {
            const messageEl = this.createMessageElement(message);
            messagesContainer.appendChild(messageEl);
        });
        
        this.scrollToBottom();
    }
    
    createMessageElement(message) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${message.sent ? 'sent' : 'received'}`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = message.text;
        
        const timeDiv = document.createElement('div');
        timeDiv.className = 'message-time';
        timeDiv.textContent = message.time;
        
        messageDiv.appendChild(contentDiv);
        messageDiv.appendChild(timeDiv);
        
        return messageDiv;
    }
    
    sendMessage() {
        const messageInput = document.querySelector('.message-input');
        const text = messageInput.value.trim();
        
        if (!text) return;
        
        const newMessage = {
            id: Date.now(),
            text: text,
            sent: true,
            time: this.getCurrentTime()
        };
        
        // Add to current chat
        this.chats[this.currentChatId].messages.push(newMessage);
        
        // Add message to UI
        const messagesContainer = document.querySelector('.messages-container');
        const messageEl = this.createMessageElement(newMessage);
        messagesContainer.appendChild(messageEl);
        
        // Clear input
        messageInput.value = '';
        
        // Scroll to bottom
        this.scrollToBottom();
        
        // Update chat preview in sidebar
        this.updateChatPreview(this.currentChatId, text);
        
        // Simulate reply after 1-2 seconds
        setTimeout(() => {
            this.simulateReply();
        }, 1000 + Math.random() * 1000);
    }
    
    simulateReply() {
        const replies = [
            'That sounds great!',
            'I agree with you.',
            'Let me think about it.',
            'Sure, no problem!',
            'Thanks for letting me know.',
            'Interesting! Tell me more.',
            'I see what you mean.',
            'Absolutely!',
            'Good point!',
            'How does that work?'
        ];
        
        const randomReply = replies[Math.floor(Math.random() * replies.length)];
        
        const replyMessage = {
            id: Date.now(),
            text: randomReply,
            sent: false,
            time: this.getCurrentTime()
        };
        
        // Add to current chat
        this.chats[this.currentChatId].messages.push(replyMessage);
        
        // Add message to UI
        const messagesContainer = document.querySelector('.messages-container');
        const messageEl = this.createMessageElement(replyMessage);
        messagesContainer.appendChild(messageEl);
        
        // Scroll to bottom
        this.scrollToBottom();
        
        // Update chat preview in sidebar
        this.updateChatPreview(this.currentChatId, randomReply);
    }
    
    updateChatPreview(chatId, lastMessage) {
        const chatItem = document.querySelector(`[data-chat-id="${chatId}"]`);
        const lastMessageEl = chatItem.querySelector('.last-message');
        const timeEl = chatItem.querySelector('.chat-time');
        
        lastMessageEl.textContent = lastMessage;
        timeEl.textContent = this.getCurrentTime();
        
        // Move chat to top of list
        const chatList = document.querySelector('.chat-list');
        chatList.insertBefore(chatItem, chatList.firstChild);
    }
    
    filterChats(searchTerm) {
        const chatItems = document.querySelectorAll('.chat-item');
        const term = searchTerm.toLowerCase();
        
        chatItems.forEach(item => {
            const name = item.querySelector('.contact-name').textContent.toLowerCase();
            const lastMessage = item.querySelector('.last-message').textContent.toLowerCase();
            
            if (name.includes(term) || lastMessage.includes(term)) {
                item.style.display = 'flex';
            } else {
                item.style.display = 'none';
            }
        });
    }
    
    getCurrentTime() {
        const now = new Date();
        let hours = now.getHours();
        const minutes = now.getMinutes().toString().padStart(2, '0');
        const ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;
        
        return `${hours}:${minutes} ${ampm}`;
    }
    
    scrollToBottom() {
        const messagesContainer = document.querySelector('.messages-container');
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    setupMobileView() {
        const sidebar = document.querySelector('.sidebar');
        const chatArea = document.querySelector('.chat-area');
        
        // Show sidebar by default on mobile
        sidebar.classList.add('active');
        
        // Add back button to chat header on mobile
        const chatHeader = document.querySelector('.chat-header');
        let backBtn = chatHeader.querySelector('.back-btn');
        
        if (!backBtn) {
            backBtn = document.createElement('button');
            backBtn.className = 'action-btn back-btn';
            backBtn.innerHTML = `
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                    <path d="M15 18L9 12L15 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
            `;
            backBtn.addEventListener('click', () => {
                sidebar.classList.add('active');
            });
            
            chatHeader.insertBefore(backBtn, chatHeader.firstChild);
        }
    }
    
    openNewChatModal() {
        const modal = document.getElementById('newChatModal');
        modal.classList.add('show');
        
        // Clear form fields
        document.getElementById('contactName').value = '';
        document.getElementById('contactPhone').value = '';
        
        // Focus on name input
        setTimeout(() => {
            document.getElementById('contactName').focus();
        }, 100);
    }
    
    createNewChat() {
        const name = document.getElementById('contactName').value.trim();
        const phone = document.getElementById('contactPhone').value.trim();
        
        // Validation
        if (!name) {
            this.showFormError('Please enter a contact name');
            return;
        }
        
        if (!phone) {
            this.showFormError('Please enter a phone number');
            return;
        }
        
        if (!phoneUtils.validatePhoneNumber(phone)) {
            this.showFormError('Please enter a valid phone number');
            return;
        }
        
        // Create new chat
        const newChatId = Object.keys(this.chats).length + 1;
        const formattedPhone = phoneUtils.formatPhoneNumber(phone);
        
        this.chats[newChatId] = {
            name: name,
            phone: phone,
            formattedPhone: formattedPhone,
            avatar: `https://picsum.photos/seed/contact${newChatId}/50/50.jpg`,
            status: 'Offline',
            messages: []
        };
        
        // Add to sidebar
        this.addChatToSidebar(newChatId);
        
        // Switch to new chat
        this.switchChat(newChatId);
        
        // Close modal
        this.closeNewChatModal();
    }
    
    addChatToSidebar(chatId) {
        const chat = this.chats[chatId];
        const chatList = document.querySelector('.chat-list');
        
        const chatItem = document.createElement('div');
        chatItem.className = 'chat-item';
        chatItem.dataset.chatId = chatId;
        chatItem.dataset.phone = chat.phone;
        
        chatItem.innerHTML = `
            <img src="${chat.avatar}" alt="Contact" class="contact-avatar">
            <div class="chat-info">
                <div class="chat-header">
                    <span class="contact-name">${chat.name}</span>
                    <span class="chat-time">Now</span>
                </div>
                <div class="chat-preview">
                    <span class="last-message">Start a conversation</span>
                </div>
                <div class="contact-phone">${chat.formattedPhone}</div>
            </div>
        `;
        
        // Add click event
        chatItem.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.chatId);
            this.switchChat(id);
        });
        
        // Insert at the beginning of the list
        chatList.insertBefore(chatItem, chatList.firstChild);
    }
    
    showFormError(message) {
        // Create or update error message
        let errorEl = document.querySelector('.form-error');
        if (!errorEl) {
            errorEl = document.createElement('div');
            errorEl.className = 'form-error';
            errorEl.style.color = '#ff6b6b';
            errorEl.style.fontSize = '12px';
            errorEl.style.marginTop = '8px';
            
            const phoneGroup = document.querySelector('.form-group:last-child');
            phoneGroup.appendChild(errorEl);
        }
        
        errorEl.textContent = message;
        
        // Remove error after 3 seconds
        setTimeout(() => {
            if (errorEl) {
                errorEl.remove();
            }
        }, 3000);
    }
    
    closeNewChatModal() {
        const modal = document.getElementById('newChatModal');
        modal.classList.remove('show');
        
        // Remove any error messages
        const errorEl = document.querySelector('.form-error');
        if (errorEl) {
            errorEl.remove();
        }
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WhatsAppClone();
});

// Global functions for modal
function closeNewChatModal() {
    const app = new WhatsAppClone();
    app.closeNewChatModal();
}

function createNewChat() {
    const app = new WhatsAppClone();
    app.createNewChat();
}

// Phone number input formatting
document.addEventListener('DOMContentLoaded', () => {
    const phoneInput = document.getElementById('contactPhone');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value;
            
            // Allow basic formatting while typing
            if (value.length === 1 && value !== '+') {
                e.target.value = '+' + value;
            }
        });
        
        phoneInput.addEventListener('blur', (e) => {
            const value = e.target.value;
            if (value && phoneUtils.validatePhoneNumber(value)) {
                e.target.value = phoneUtils.formatPhoneNumber(value);
            }
        });
    }
    
    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const modal = document.getElementById('newChatModal');
            if (modal.classList.contains('show')) {
                closeNewChatModal();
            }
        }
    });
    
    // Close modal on background click
    const modal = document.getElementById('newChatModal');
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeNewChatModal();
            }
        });
    }
});

// Add some additional utility functions
const utils = {
    // Format timestamp
    formatTimestamp: (date) => {
        const now = new Date();
        const messageDate = new Date(date);
        const diffInHours = (now - messageDate) / (1000 * 60 * 60);
        
        if (diffInHours < 24) {
            return messageDate.toLocaleTimeString('en-US', { 
                hour: 'numeric', 
                minute: '2-digit',
                hour12: true 
            });
        } else if (diffInHours < 48) {
            return 'Yesterday';
        } else {
            return messageDate.toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric' 
            });
        }
    },
    
    // Debounce function for search
    debounce: (func, wait) => {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }
};

// Add keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + K for search focus
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        document.querySelector('.search-input').focus();
    }
    
    // Escape to clear search
    if (e.key === 'Escape') {
        const searchInput = document.querySelector('.search-input');
        if (document.activeElement === searchInput) {
            searchInput.value = '';
            searchInput.blur();
        }
    }
});
