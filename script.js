document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM fully loaded and parsed');

    // EmailJS initialization
    emailjs.init("OvxBoAeOh8WVtJn3o");

    const contactForm = document.getElementById('contact-form');
    contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    
    fetch('https://api.jsemail.net/email', {
        method: 'POST',
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            alert('Thank you for your message. We will get back to you soon!');
            contactForm.reset();
        } else {
            alert('There was an error sending your message. Please try again later.');
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('There was an error sending your message. Please try again later.');
    });
});

    // Testimonial slider
    const testimonialSlider = document.querySelector('.testimonial-slider');
    if (testimonialSlider) {
        const testimonials = testimonialSlider.querySelectorAll('.testimonial');
        let currentTestimonial = 0;

        function showTestimonial(index) {
            testimonials.forEach((testimonial, i) => {
                testimonial.style.transform = `translateX(${100 * (i - index)}%)`;
            });
        }

        function nextTestimonial() {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }

        if (testimonials.length > 0) {
            setInterval(nextTestimonial, 5000);
            showTestimonial(currentTestimonial);
        }
    }

    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Enhanced Chatbot Implementation
    initializeEnhancedChatbot();
});

// Enhanced Chatbot Functionality
function initializeEnhancedChatbot() {
    // Chatbot State
    let isOpen = false;
    let messages = [];
    let isLoading = false;
    let apiKey = OPEN_AI_KEY; // Your provided key

    // Company Context for AI
    const companyContext = `You are a helpful and friendly customer service representative for Crystal Water Works, a premier irrigation company serving Northern Michigan since 1985.

COMPANY INFORMATION:
- Location: 360 Day Avenue, Frankfort, MI 49635
- Phone: 231-352-9253
- Email: crystalwaterworks@gmail.com
- Website: crystalwaterworks.com
- Serving Northern Michigan for over 35 years

2025 SERVICE PRICING:
- Spring Activation: $140 (standard backflow), $180 (lake pump)
- Fall Winterization: $145 (standard backflow), $190 (lake pump)  
- Spring & Fall Package: $270 (backflow), $350 (lake pump) - SAVE MONEY!
- New Installation: Custom quotes (free estimates available)
- Repairs: Varies by scope, emergency service available
- Service calls during season: Contact for current rates

PRODUCTS WE SPECIALIZE IN:
- Toro 570Z Series Sprinklers (precision for small, intricate areas)
- Mini 8 Series (efficient 1/2" gear-driven for medium areas)
- Super 800 Series Rotors (5" pop-up for large turf areas)
- Evolution Controllers (smart automation brain of your system)
- Toro EZ-Flo Plus Valves (reliable flow control, extreme weather tested)
- Febco Model 765 Backflow Preventers (freeze plug design)
- Sta-Rite Pumps (rapid priming for lake water systems)
- Drip/Trickle systems (precise water delivery, waste reduction)

SERVICE AREA: We proudly serve Frankfort, Beulah, Benzonia, Lake Leelanau, Manistee, Glen Arbor, Empire, Elberta, Honor, Onekama, Bear Lake, and all surrounding Northern Michigan communities.

KEY SELLING POINTS:
- Only certified Toro dealer in the area
- New systems come with warranties up to 5 years
- Full-time service crew for quick response times
- Over 35 years of expertise and local knowledge
- Family-owned and operated since 1985
- Fully stocked vehicle fleet ready for any job

SEASONAL TIMING:
- Spring activations: Typically late April through May
- Fall winterizations: Must complete before first hard freeze (usually by late October)
- Emergency repairs available during irrigation season
- Winter planning and consultations available

COMMON SERVICES:
- System design and installation
- Spring startup and activation
- Fall winterization and blowouts
- Leak detection and repair
- Sprinkler head replacement
- Controller programming and upgrades
- Valve and pump maintenance
- System efficiency upgrades

When customers want to schedule service or get quotes:
1. Collect: Full name, phone number, email address, property address, type of service needed, preferred timeframe
2. Let them know someone from our office will contact them within 1-2 business days
3. For emergency repairs, recommend calling 231-352-9253 directly
4. Mention that estimates for new installations are free

Be conversational, helpful, and knowledgeable. Use a friendly tone that reflects our family business values. If asked about technical details you're uncertain about, offer to have one of our experienced technicians provide more specific information.`;

    // Create Enhanced Chatbot HTML
    createChatbotHTML();

    // DOM Elements
    const chatbotToggle = document.getElementById('enhanced-chatbot-toggle');
    const chatbotWidget = document.getElementById('enhanced-chatbot-widget');
    const chatbotClose = document.getElementById('enhanced-chatbot-close');
    const chatbotInput = document.getElementById('enhanced-chatbot-input');
    const chatbotSend = document.getElementById('enhanced-chatbot-send');
    const chatbotMessages = document.getElementById('enhanced-chatbot-messages');
    const quickActionBtns = document.querySelectorAll('.enhanced-quick-action-btn');
    const notificationBadge = document.getElementById('enhanced-notification-badge');

    if (!chatbotToggle) return; // Exit if chatbot elements not found

    // Initialize
    setTimeout(() => {
        if (notificationBadge) notificationBadge.style.display = 'none';
    }, 8000);

    // Auto-resize textarea
    if (chatbotInput) {
        chatbotInput.addEventListener('input', function() {
            this.style.height = 'auto';
            this.style.height = Math.min(this.scrollHeight, 120) + 'px';
        });
    }

    // Add initial welcome message
    setTimeout(() => {
        addMessage("Hi there! 👋 I'm here to help with all your irrigation needs. Whether you're looking for pricing, need to schedule service, or have questions about your system, I'm ready to assist! What can I help you with today?", false);
    }, 1500);

    // Toggle Functions
    function toggleChatbot() {
        isOpen = !isOpen;
        if (chatbotWidget) chatbotWidget.classList.toggle('active', isOpen);
        if (chatbotToggle) chatbotToggle.classList.toggle('active', isOpen);
        if (notificationBadge) notificationBadge.style.display = 'none';
        
        if (isOpen && chatbotInput) {
            chatbotInput.focus();
            if (chatbotMessages) chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }
    }

    // Event Listeners
    if (chatbotToggle) chatbotToggle.addEventListener('click', toggleChatbot);
    if (chatbotClose) chatbotClose.addEventListener('click', toggleChatbot);

    // Message Functions
    function addMessage(message, isUser = false, showTime = true) {
        if (!chatbotMessages) return;

        const messageDiv = document.createElement('div');
        messageDiv.className = `enhanced-chatbot-message ${isUser ? 'user-message' : ''}`;
        
        const avatarDiv = document.createElement('div');
        avatarDiv.className = 'enhanced-message-avatar';
        avatarDiv.textContent = isUser ? '👤' : '💧';
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'enhanced-message-content';
        
        const textP = document.createElement('p');
        textP.innerHTML = message.replace(/\n/g, '<br>');
        contentDiv.appendChild(textP);
        
        if (showTime) {
            const timeDiv = document.createElement('div');
            timeDiv.className = 'enhanced-message-time';
            timeDiv.textContent = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
            contentDiv.appendChild(timeDiv);
        }
        
        messageDiv.appendChild(avatarDiv);
        messageDiv.appendChild(contentDiv);
        
        chatbotMessages.appendChild(messageDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        
        messages.push({ role: isUser ? 'user' : 'assistant', content: message });
    }

    function showTypingIndicator() {
        if (!chatbotMessages) return null;

        const typingDiv = document.createElement('div');
        typingDiv.className = 'enhanced-chatbot-message typing-message';
        typingDiv.innerHTML = `
            <div class="enhanced-message-avatar">💧</div>
            <div class="enhanced-typing-indicator">
                <div class="enhanced-typing-dot"></div>
                <div class="enhanced-typing-dot"></div>
                <div class="enhanced-typing-dot"></div>
            </div>
        `;
        chatbotMessages.appendChild(typingDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        return typingDiv;
    }

    // Enhanced Response Function with AI and fallback
    async function getResponse(userMessage) {
        // Try AI response first
        if (apiKey && apiKey.startsWith('sk-')) {
            try {
                const response = await fetch('https://api.openai.com/v1/chat/completions', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${apiKey}`
                    },
                    body: JSON.stringify({
                        model: 'gpt-4',
                        messages: [
                            { role: 'system', content: companyContext },
                            ...messages.slice(-6),
                            { role: 'user', content: userMessage }
                        ],
                        temperature: 0.7,
                        max_tokens: 500
                    })
                });

                if (response.ok) {
                    const data = await response.json();
                    return data.choices[0].message.content;
                }
            } catch (error) {
                console.error('AI Response Error:', error);
            }
        }

        // Fallback to predefined responses
        return getSmartFallbackResponse(userMessage);
    }

    // Smart Fallback Response System
    function getSmartFallbackResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        // Pricing inquiries
        if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('pricing')) {
            return `Our 2025 pricing is:\n\n🌱 **Spring Activation:** $140 (standard) / $180 (lake pump)\n❄️ **Fall Winterization:** $145 (standard) / $190 (lake pump)\n💰 **Spring & Fall Package:** $270 (standard) / $350 (lake pump) - Save money!\n🏠 **New Installation:** Custom quotes with free estimates\n\nFor a detailed quote for your property, please call us at 231-352-9253 or use our contact form!`;
        }
        
        // Scheduling
        if (lowerMessage.includes('schedule') || lowerMessage.includes('appointment') || lowerMessage.includes('book')) {
            return `I'd be happy to help you schedule service! 📅\n\nTo get you scheduled quickly, please call us at **231-352-9253** or fill out our contact form with:\n• Your name and contact info\n• Property address\n• Type of service needed\n• Preferred timing\n\nWe'll contact you within 1-2 business days to confirm your appointment. For urgent repairs, calling is the fastest option!`;
        }
        
        // Winterization
        if (lowerMessage.includes('winter') || lowerMessage.includes('freeze') || lowerMessage.includes('blowout')) {
            return `❄️ **Winterization is crucial** for protecting your system!\n\nWe typically winterize systems from October through before the first hard freeze. Our winterization service includes:\n• Complete system drain and blowout\n• Valve and controller shutdown\n• System inspection\n\n**Pricing:** $145 (standard) / $190 (lake pump)\n\nDon't wait too long - book early to ensure availability! Call 231-352-9253`;
        }
        
        // Spring activation
        if (lowerMessage.includes('spring') || lowerMessage.includes('activation') || lowerMessage.includes('startup')) {
            return `🌱 **Spring Activation** gets your system ready for the season!\n\nWe typically start activations in late April through May. Our service includes:\n• System inspection and testing\n• Checking for winter damage\n• Adjusting sprinkler heads\n• Programming controller\n\n**Pricing:** $140 (standard) / $180 (lake pump)\n\nCall 231-352-9253 to schedule your spring startup!`;
        }
        
        // Service areas
        if (lowerMessage.includes('area') || lowerMessage.includes('service') || lowerMessage.includes('location')) {
            return `🗺️ We proudly serve all of **Northern Michigan** including:\n\n• Frankfort & Elberta\n• Beulah & Benzonia\n• Lake Leelanau & Glen Arbor\n• Manistee & Bear Lake\n• Empire & Honor\n• Onekama & surrounding areas\n\nBeen serving the region since 1985! If you're unsure if we service your area, just call 231-352-9253 and we'll let you know.`;
        }
        
        // Repairs
        if (lowerMessage.includes('repair') || lowerMessage.includes('broken') || lowerMessage.includes('fix') || lowerMessage.includes('leak')) {
            return `🔧 **Need repairs?** Our experienced team can help!\n\nCommon repairs we handle:\n• Broken sprinkler heads\n• Valve replacements\n• Leak detection and repair\n• Controller programming\n• Pump maintenance\n\nFor emergency repairs during the season, call **231-352-9253** directly. We have a full-time service crew ready to help!`;
        }
        
        // Products/equipment
        if (lowerMessage.includes('toro') || lowerMessage.includes('sprinkler') || lowerMessage.includes('controller') || lowerMessage.includes('equipment')) {
            return `🏆 **We're the only certified Toro dealer in the area!**\n\nOur premium products include:\n• Toro 570Z Series (small areas)\n• Mini 8 Series (medium areas)\n• Super 800 Series (large turf)\n• Evolution Controllers (smart automation)\n• EZ-Flo Plus Valves (reliable control)\n\nAll new systems come with **up to 5-year warranties**. We use only the best equipment for long-lasting performance!`;
        }
        
        // Contact info
        if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('call') || lowerMessage.includes('reach')) {
            return `📞 **Contact Crystal Water Works:**\n\n• **Phone:** 231-352-9253\n• **Address:** 360 Day Avenue, Frankfort, MI 49635\n• **Email:** crystalwaterworks@gmail.com\n• **Website:** crystalwaterworks.com\n\nWe're here to help with all your irrigation needs! Our office will get back to you within 1-2 business days.`;
        }
        
        // General/default response
        return `Thanks for your question! 🌿\n\nI'm here to help with:\n• Service pricing and quotes\n• Scheduling activations or winterizations\n• System repairs and troubleshooting\n• Service area information\n• Product recommendations\n\nFor immediate assistance or detailed questions, please call us at **231-352-9253**. Our experienced team has been serving Northern Michigan since 1985!`;
    }

    // Send Message Function
    async function sendMessage(message) {
        if (!message.trim() || isLoading) return;
        
        isLoading = true;
        if (chatbotSend) chatbotSend.disabled = true;
        
        // Add user message
        addMessage(message, true);
        if (chatbotInput) {
            chatbotInput.value = '';
            chatbotInput.style.height = 'auto';
        }
        
        // Show typing indicator
        const typingIndicator = showTypingIndicator();
        
        // Get response
        const response = await getResponse(message);
        
        // Remove typing indicator and add response
        setTimeout(() => {
            if (typingIndicator) typingIndicator.remove();
            addMessage(response, false);
            isLoading = false;
            if (chatbotSend) chatbotSend.disabled = false;
        }, 1000 + Math.random() * 1000);
    }

    // Event Listeners for Input
    if (chatbotSend) {
        chatbotSend.addEventListener('click', () => {
            if (chatbotInput) sendMessage(chatbotInput.value);
        });
    }

    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMessage(chatbotInput.value);
            }
        });
    }

    // Quick Action Buttons
    quickActionBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const message = btn.getAttribute('data-message');
            sendMessage(message);
        });
    });

    // Close chatbot when clicking outside
    document.addEventListener('click', (e) => {
        if (isOpen && chatbotToggle && chatbotWidget && 
            !chatbotToggle.contains(e.target) && !chatbotWidget.contains(e.target)) {
            toggleChatbot();
        }
    });

    // Prevent chatbot from closing when clicking inside
    if (chatbotWidget) {
        chatbotWidget.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }

    // Accessibility
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && isOpen) {
            toggleChatbot();
        }
    });
}

// Create Enhanced Chatbot HTML
function createChatbotHTML() {
    const chatbotHTML = `
        <div class="enhanced-chatbot-container">
            <button class="enhanced-chatbot-toggle" id="enhanced-chatbot-toggle" aria-label="Open chat">
                <div class="enhanced-notification-badge" id="enhanced-notification-badge">💬</div>
                <span class="enhanced-chat-icon">💧</span>
                <span class="enhanced-close-icon">✕</span>
            </button>

            <div class="enhanced-chatbot-widget" id="enhanced-chatbot-widget" role="dialog" aria-labelledby="enhanced-chatbot-title">
                <div class="enhanced-chatbot-header">
                    <div class="enhanced-chatbot-header-content">
                        <div class="enhanced-chatbot-avatar">💧</div>
                        <div class="enhanced-chatbot-info">
                            <div class="enhanced-chatbot-title" id="enhanced-chatbot-title">Crystal Water Works</div>
                            <div class="enhanced-chatbot-status">
                                <div class="enhanced-status-indicator"></div>
                                Online • Irrigation Assistant
                            </div>
                        </div>
                    </div>
                    <button class="enhanced-chatbot-close" id="enhanced-chatbot-close" aria-label="Close chat">✕</button>
                </div>

                <div class="enhanced-chatbot-messages" id="enhanced-chatbot-messages"></div>

                <div class="enhanced-chatbot-quick-actions" id="enhanced-chatbot-quick-actions">
                    <button class="enhanced-quick-action-btn" data-message="What are your 2025 service prices?">2025 Pricing</button>
                    <button class="enhanced-quick-action-btn" data-message="I need to schedule a spring activation">Schedule Service</button>
                    <button class="enhanced-quick-action-btn" data-message="When should I winterize my system?">Winterization</button>
                    <button class="enhanced-quick-action-btn" data-message="I have a broken sprinkler head">Repair Help</button>
                    <button class="enhanced-quick-action-btn" data-message="Do you service Lake Leelanau area?">Service Areas</button>
                </div>

                <div class="enhanced-chatbot-input-container">
                    <textarea 
                        class="enhanced-chatbot-input" 
                        id="enhanced-chatbot-input" 
                        placeholder="Ask about irrigation services..."
                        rows="1"
                        aria-label="Type your message"
                    ></textarea>
                    <button class="enhanced-chatbot-send" id="enhanced-chatbot-send" aria-label="Send message">➤</button>
                </div>
            </div>
        </div>
    `;

    // Remove existing chatbot if any
    const existingChatbot = document.querySelector('.chatbot-container, .enhanced-chatbot-container');
    if (existingChatbot) {
        existingChatbot.remove();
    }

    // Add new enhanced chatbot to body
    document.body.insertAdjacentHTML('beforeend', chatbotHTML);
}
