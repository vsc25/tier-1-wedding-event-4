/* ========================================
   WIDGET.JS
   AI Chat Widget UI Controller
   ======================================== */

(function() {
    'use strict';

    // Widget state
    let chatOpen = false;
    let currentLanguage = 'en';
    let csrfToken = '';
    let sessionId = '';
    let turnstileToken = '';

    // ========================================
    // TOGGLE CHAT WIDGET
    // ========================================
    window.toggleChat = function() {
        const panel = document.getElementById('chatPanel');
        const bubble = document.getElementById('chatBubble');

        if (!panel) return;

        chatOpen = !chatOpen;

        if (chatOpen) {
            panel.classList.add('open');
            panel.setAttribute('aria-hidden', 'false');
            bubble.setAttribute('aria-label', 'Close AI chat assistant');

            // Initialize chat if first open
            const messages = document.getElementById('chatMessages');
            if (messages && messages.children.length === 0) {
                initChatFlow();
            }

            // Focus input
            setTimeout(function() {
                const input = document.getElementById('chatInput');
                if (input) input.focus();
            }, 300);

            // Fetch CSRF token
            fetchCsrfToken();
        } else {
            panel.classList.remove('open');
            panel.setAttribute('aria-hidden', 'true');
            bubble.setAttribute('aria-label', 'Open AI chat assistant');
        }
    };

    window.openWidget = function() {
        if (!chatOpen) {
            toggleChat();
        }
    };

    // ========================================
    // LANGUAGE TOGGLE
    // ========================================
    window.toggleLanguage = function() {
        currentLanguage = currentLanguage === 'en' ? 'hi' : 'en';
        const langLabel = document.getElementById('langLabel');
        if (langLabel) {
            langLabel.textContent = currentLanguage.toUpperCase();
        }

        // Restart chat with new language
        const messages = document.getElementById('chatMessages');
        if (messages) {
            messages.innerHTML = '';
        }
        initChatFlow();
    };

    // ========================================
    // SEND CHAT MESSAGE
    // ========================================
    window.sendChatMessage = function() {
        const input = document.getElementById('chatInput');
        if (!input) return;

        const text = input.value.trim();
        if (!text) return;

        // Add user message
        addMessage(text, 'user');
        input.value = '';

        // Process through chat flow
        if (window.processChatFlow) {
            window.processChatFlow(text, currentLanguage);
        }
    };

    window.handleChatKey = function(event) {
        if (event.key === 'Enter') {
            event.preventDefault();
            sendChatMessage();
        }
    };

    // ========================================
    // ADD MESSAGE TO CHAT
    // ========================================
    window.addMessage = function(text, sender) {
        const messages = document.getElementById('chatMessages');
        if (!messages) return;

        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-message ' + sender;
        msgDiv.textContent = text;
        messages.appendChild(msgDiv);
        messages.scrollTop = messages.scrollHeight;
    };

    // ========================================
    // SHOW TYPING INDICATOR
    // ========================================
    window.showTyping = function() {
        const messages = document.getElementById('chatMessages');
        if (!messages) return;

        const typingDiv = document.createElement('div');
        typingDiv.className = 'chat-message typing';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = '<div class="typing-dots"><span></span><span></span><span></span></div>';
        messages.appendChild(typingDiv);
        messages.scrollTop = messages.scrollHeight;
    };

    window.hideTyping = function() {
        const typing = document.getElementById('typingIndicator');
        if (typing) {
            typing.remove();
        }
    };

    // ========================================
    // SHOW QUICK REPLIES
    // ========================================
    window.showQuickReplies = function(replies) {
        const container = document.getElementById('quickReplies');
        if (!container) return;

        container.innerHTML = '';

        replies.forEach(function(reply) {
            const btn = document.createElement('button');
            btn.className = 'quick-reply-btn';
            btn.textContent = reply;
            btn.addEventListener('click', function() {
                sendChatMessageFromReply(reply);
            });
            container.appendChild(btn);
        });
    };

    window.clearQuickReplies = function() {
        const container = document.getElementById('quickReplies');
        if (container) {
            container.innerHTML = '';
        }
    };

    function sendChatMessageFromReply(text) {
        const input = document.getElementById('chatInput');
        if (input) {
            input.value = text;
            sendChatMessage();
        }
    }

    // ========================================
    // INITIALIZE CHAT FLOW
    // ========================================
    function initChatFlow() {
        if (window.startChatFlow) {
            window.startChatFlow(currentLanguage);
        }
    }

    // ========================================
    // FETCH CSRF TOKEN
    // ========================================
    function fetchCsrfToken() {
        // DEMO MODE: no backend on GitHub Pages, skip CSRF fetch entirely
        if (window.DEMO_MODE) {
            csrfToken = 'demo-mode';
            sessionId = 'demo-session';
            return;
        }
        fetch('backend/chat_proxy.php', {
            method: 'GET',
            credentials: 'same-origin',
            headers: {
                'X-Requested-With': 'XMLHttpRequest'
            }
        })
        .then(function(response) {
            if (!response.ok) throw new Error('CSRF fetch failed');
            return response.json();
        })
        .then(function(data) {
            if (data.csrf_token) {
                csrfToken = data.csrf_token;
            }
            if (data.session_id) {
                sessionId = data.session_id;
            }
        })
        .catch(function(err) {
            console.warn('CSRF token fetch failed:', err);
        });
    }

    // ========================================
    // SUBMIT LEAD TO BACKEND
    // ========================================
    window.submitLead = function(leadData) {
        return new Promise(function(resolve, reject) {
            // DEMO MODE: no backend on GitHub Pages, resolve immediately
            // so the chat flow proceeds straight to the WhatsApp handoff
            if (window.DEMO_MODE) {
                resolve({ success: true, demo: true });
                return;
            }

            // Honeypot check
            const honeypot = document.getElementById('website');
            if (honeypot && honeypot.value) {
                reject(new Error('Bot detected'));
                return;
            }

            // Time trap check (minimum 3 seconds)
            if (window.pageLoadTime && (Date.now() - window.pageLoadTime) < 3000) {
                reject(new Error('Form submitted too quickly'));
                return;
            }

            // Add metadata
            leadData.language = currentLanguage;
            leadData.csrf_token = csrfToken;
            leadData.session_id = sessionId;
            leadData.source = window.location.pathname;

            // Add honeypot field (should be empty)
            leadData.website = honeypot ? honeypot.value : '';

            fetch('backend/save_lead.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-Token': csrfToken,
                    'X-Requested-With': 'XMLHttpRequest'
                },
                credentials: 'same-origin',
                body: JSON.stringify(leadData)
            })
            .then(function(response) {
                if (!response.ok) {
                    throw new Error('Server error: ' + response.status);
                }
                return response.json();
            })
            .then(function(data) {
                if (data.success) {
                    resolve(data);
                } else {
                    reject(new Error(data.error || 'Lead submission failed'));
                }
            })
            .catch(function(err) {
                reject(err);
            });
        });
    };

    // ========================================
    // REDIRECT TO WHATSAPP
    // ========================================
    window.redirectToWhatsApp = function(leadData) {
        // Build message
        let message = 'Hello! I am interested in booking a venue.\n\n';
        message += 'Name: ' + (leadData.name || 'Not provided') + '\n';
        message += 'Event Type: ' + (leadData.event_type || 'Not specified') + '\n';
        message += 'Date: ' + (leadData.event_date || 'To be decided') + '\n';
        message += 'Guests: ' + (leadData.guests || 'Not specified') + '\n';
        message += 'Budget: ' + (leadData.budget || 'Not specified') + '\n';
        message += 'Venue Preference: ' + (leadData.venue_pref || 'Any') + '\n';

        // DEMO MODE: no backend on GitHub Pages, go straight to wa.me
        if (window.DEMO_MODE) {
            window.open('https://wa.me/919876543210?text=' + encodeURIComponent(message), '_blank');
            return;
        }

        // Open WhatsApp
        const waUrl = 'backend/wame_redirect.php?msg=' + encodeURIComponent(message);

        fetch(waUrl, {
            method: 'GET',
            credentials: 'same-origin'
        })
        .then(function(response) {
            return response.json();
        })
        .then(function(data) {
            if (data.url) {
                window.open(data.url, '_blank');
            }
        })
        .catch(function() {
            // Fallback - direct wa.me
            window.open('https://wa.me/919876543210?text=' + encodeURIComponent(message), '_blank');
        });
    };

})();
