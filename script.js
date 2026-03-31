// Navigation Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

mobileBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Change icon
    const icon = mobileBtn.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = mobileBtn.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // Offset for fixed navbar
                behavior: 'smooth'
            });
        }
    });
});

// Modal Logic
const enrollModal = document.getElementById('enrollModal');
const enrollBtn = document.getElementById('enrollBtn');
const closeModal = document.querySelector('.close-modal');
const enrollForm = document.getElementById('enrollForm');

if(enrollBtn) {
    enrollBtn.addEventListener('click', (e) => {
        e.preventDefault();
        enrollModal.classList.add('active');
    });
}

if(closeModal) {
    closeModal.addEventListener('click', () => {
        enrollModal.classList.remove('active');
    });
}

window.addEventListener('click', (e) => {
    if (e.target === enrollModal) {
        enrollModal.classList.remove('active');
    }
});

if(enrollForm) {
    enrollForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('studentName').value;
        const grade = document.getElementById('studentGrade').value;
        const subjects = document.getElementById('studentSubjects').value;
        const message = document.getElementById('studentMessage').value;
        
        const whatsappNum = "917507715370";
        let whatsappText = `Hello Study Box Tuition! I would like to enroll.%0A%0A*Student Name:* ${name}%0A*Grade/Standard:* ${grade}%0A*Subjects:* ${subjects}`;
        
        if(message.trim() !== '') {
            whatsappText += `%0A*Message:* ${message}`;
        }
        
        window.open(`https://wa.me/${whatsappNum}?text=${whatsappText}`, '_blank');
        
        enrollModal.classList.remove('active');
        enrollForm.reset();
    });
}

// FAQ Accordion Logic
const faqQuestions = document.querySelectorAll('.faq-question');
if(faqQuestions.length > 0) {
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentNode;
            
            // Close other items
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// AI Chat Bot Logic
const openChatBtn = document.getElementById('openChat');
const closeChatBtn = document.getElementById('closeChat');
const chatWidget = document.getElementById('chatWidget');
const chatBody = document.getElementById('chatBody');
const chatInput = document.getElementById('chatInput');
const chatSend = document.getElementById('chatSend');

let chatStep = 0;
const userData = {
    name: '',
    grade: '',
    subjects: ''
};

if(openChatBtn) {
    openChatBtn.addEventListener('click', () => {
        chatWidget.classList.add('active');
        openChatBtn.style.display = 'none';
        chatInput.focus();
    });
}

if(closeChatBtn) {
    closeChatBtn.addEventListener('click', () => {
        chatWidget.classList.remove('active');
        openChatBtn.style.display = 'flex';
    });
}

function appendMessage(sender, text) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('chat-message');
    msgDiv.classList.add(sender === 'bot' ? 'bot-message' : 'user-message');
    msgDiv.innerText = text;
    chatBody.appendChild(msgDiv);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function handleChatFlow(userInput) {
    if (chatStep === 0) {
        userData.name = userInput;
        appendMessage('bot', `Nice to meet you, ${userData.name}! Which standard/grade are you in?`);
        chatStep++;
    } else if (chatStep === 1) {
        userData.grade = userInput;
        appendMessage('bot', `Great! What subjects are you looking to study?`);
        chatStep++;
    } else if (chatStep === 2) {
        userData.subjects = userInput;
        appendMessage('bot', `Awesome. I'm taking you to WhatsApp now to finalize your enrollment with Sushmita Mam!`);
        chatStep++;
        
        setTimeout(() => {
            const whatsappNum = "917507715370";
            const whatsappText = `Hello Study Box Tuition! I would like to enroll via the AI Bot.%0A%0A*Name:* ${userData.name}%0A*Grade:* ${userData.grade}%0A*Subjects:* ${userData.subjects}`;
            window.open(`https://wa.me/${whatsappNum}?text=${whatsappText}`, '_blank');
            
            // Reset chat
            chatStep = 0;
            chatWidget.classList.remove('active');
            openChatBtn.style.display = 'flex';
            
            // Clear chat body
            chatBody.innerHTML = '<div class="chat-message bot-message">Hello there! I\'m the Study Box Assistant. I can help you enroll or answer your questions. What is your name?</div>';
        }, 1500);
    }
}

if(chatSend) {
    chatSend.addEventListener('click', () => {
        const text = chatInput.value.trim();
        if(text) {
            appendMessage('user', text);
            chatInput.value = '';
            
            // Simulate typing delay
            setTimeout(() => {
                handleChatFlow(text);
            }, 600);
        }
    });

    chatInput.addEventListener('keypress', (e) => {
        if(e.key === 'Enter') {
            chatSend.click();
        }
    });
}
