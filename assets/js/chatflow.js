/* ========================================
   CHATFLOW.JS
   Rule-Based Decision Tree AI - Zero LLM Cost
   Supports English & Hindi/Hinglish
   ======================================== */

(function() {
    'use strict';

    // ========================================
    // TRANSLATIONS
    // ========================================
    const translations = {
        en: {
            welcome: "Welcome to Royal Heritage Banquets! I am your AI assistant. How can I help you today?",
            chooseLanguage: "Choose your preferred language:",
            languageOptions: ["English", "Hindi"],
            menuOptions: ["Book a Venue", "Check Packages", "Catering Menu", "View Gallery", "Contact Us", "FAQ"],
            askEventType: "What type of event are you planning?",
            eventTypes: ["Wedding", "Corporate Event", "Birthday Party", "Other"],
            askDate: "When is your event? (Please provide the date)",
            askGuests: "How many guests are you expecting?",
            guestOptions: ["50-100", "100-250", "250-500", "500+"],
            askVenue: "Which venue would you prefer?",
            venueOptions: ["Maharaja Hall (500)", "Rajwada Hall (250)", "Crystal Garden (150)", "Not sure yet"],
            askBudget: "What is your approximate budget range?",
            budgetOptions: ["Under ₹2 Lakh", "₹2-5 Lakh", "₹5-10 Lakh", "Above ₹10 Lakh"],
            askName: "May I know your name?",
            askWhatsApp: "Please share your WhatsApp number for us to contact you.",
            askFoodPref: "What food preference do you have?",
            foodOptions: ["Vegetarian", "Non-Vegetarian", "Both"],
            askPerPlate: "What is your per-plate budget?",
            perPlateOptions: ["₹450-650", "₹650-850", "₹850-1100", "Above ₹1100"],
            askDietary: "Any dietary requirements?",
            dietaryOptions: ["Jain Food", "No Onion/Garlic", "None"],
            askCuisine: "Preferred cuisine type?",
            cuisineOptions: ["North Indian", "South Indian", "Chinese", "Mixed"],
            thankYou: "Thank you, {name}! We have received your enquiry. Our team will contact you on WhatsApp shortly.",
            error: "I apologize, I didn't understand that. Please select from the options below.",
            notSure: "No problem! I can help you decide based on your requirements.",
            faqWelcome: "Here are some frequently asked questions. What would you like to know?",
            faqOptions: [
                "What is the booking process?",
                "Do you provide catering?",
                "What is the cancellation policy?",
                "Is parking available?",
                "Can I visit before booking?",
                "What are the payment terms?"
            ],
            faqAnswers: {
                "What is the booking process?": "Our booking process is simple: 1) Enquire via this chat or call us, 2) Schedule a site visit, 3) Choose your package, 4) Pay 50% advance to confirm the date, 5) Final details 15 days before the event.",
                "Do you provide catering?": "Yes! We have an in-house FSSAI-certified kitchen. We offer veg, non-veg, and Jain options with live cooking stations. Per plate starts from ₹450.",
                "What is the cancellation policy?": "Cancellations made 60+ days before the event receive a full refund minus 10% administrative fee. 30-60 days: 50% refund. Less than 30 days: no refund but date can be rescheduled once.",
                "Is parking available?": "Yes, we offer free valet parking. Maharaja Hall has space for 100 cars, Rajwada Hall for 50 cars, and Crystal Garden for 30 cars.",
                "Can I visit before booking?": "Absolutely! We encourage site visits. You can visit any day between 10 AM and 7 PM. Please book your visit via this chat or call us to schedule.",
                "What are the payment terms?": "50% advance at the time of booking to block the date. 30% due 30 days before the event. Remaining 20% due 7 days before the event. We accept UPI, bank transfer, and cash."
            },
            backToMenu: "Back to Main Menu",
            bookNow: "Book Now",
            getQuote: "Get Quote",
            siteVisit: "Schedule Site Visit",
            callUs: "Call Us"
        },
        hi: {
            welcome: "Royal Heritage Banquets mein aapka swagat hai! Main aapki AI assistant hoon. Aapki kya madad kar sakti hoon?",
            chooseLanguage: "Apni pasand ki bhasha chunein:",
            languageOptions: ["English", "Hindi"],
            menuOptions: ["Venue Book Karein", "Packages Dekhein", "Catering Menu", "Gallery Dekhein", "Contact Karein", "FAQ"],
            askEventType: "Aap kis type ka event plan kar rahe hain?",
            eventTypes: ["Shaadi", "Corporate Event", "Birthday Party", "Kuch Aur"],
            askDate: "Aapka event kab hai? (Kripya date batayein)",
            askGuests: "Kitne mehman aa rahe hain?",
            guestOptions: ["50-100", "100-250", "250-500", "500+"],
            askVenue: "Aapko kaunsa venue pasand hai?",
            venueOptions: ["Maharaja Hall (500)", "Rajwada Hall (250)", "Crystal Garden (150)", "Abhi sure nahi"],
            askBudget: "Aapka approximate budget kya hai?",
            budgetOptions: ["₹2 Lakh se kam", "₹2-5 Lakh", "₹5-10 Lakh", "₹10 Lakh se zyada"],
            askName: "Kripya apna naam batayein?",
            askWhatsApp: "Aapka WhatsApp number share karein taaki hum aap se contact kar sakein.",
            askFoodPref: "Aapka food preference kya hai?",
            foodOptions: ["Shakahari", "Mansahari", "Dono"],
            askPerPlate: "Per plate budget kya hai?",
            perPlateOptions: ["₹450-650", "₹650-850", "₹850-1100", "₹1100 se zyada"],
            askDietary: "Koi khaas dietary requirement?",
            dietaryOptions: ["Jain Khana", "No Onion/Garlic", "Kuch Nahi"],
            askCuisine: "Kis cuisine mein interest hai?",
            cuisineOptions: ["North Indian", "South Indian", "Chinese", "Mixed"],
            thankYou: "Dhanyavaad, {name}! Humne aapki enquiry receive kar li hai. Hamari team jaldi hi WhatsApp par aap se contact karegi.",
            error: "Maaf kijiye, main samajh nahi paayi. Kripya neeche diye options mein se chunein.",
            notSure: "Koi baat nahi! Main aapki requirements ke hisaab se madad kar sakti hoon.",
            faqWelcome: "Yahan kuch common questions hain. Aap kya jaanna chahte hain?",
            faqOptions: [
                "Booking process kya hai?",
                "Kya aap catering provide karte hain?",
                "Cancellation policy kya hai?",
                "Parking available hai?",
                "Booking se pehle visit kar sakte hain?",
                "Payment terms kya hain?"
            ],
            faqAnswers: {
                "Booking process kya hai?": "Hamara booking process bahut simple hai: 1) Is chat ya call se enquiry karein, 2) Site visit schedule karein, 3) Package chunein, 4) 50% advance dekar date confirm karein, 5) Event se 15 din pehle final details.",
                "Kya aap catering provide karte hain?": "Haan! Hamare paas FSSAI-certified in-house kitchen hai. Veg, non-veg, aur Jain options available hain, live cooking stations ke saath. Per plate ₹450 se shuru.",
                "Cancellation policy kya hai?": "Event se 60+ din pehle cancellation par full refund milega (10% admin fee ke alawa). 30-60 din: 50% refund. 30 din se kam: refund nahi, lekin ek baar date reschedule ho sakti hai.",
                "Parking available hai?": "Haan, free valet parking available hai. Maharaja Hall mein 100 cars, Rajwada Hall mein 50 cars, aur Crystal Garden mein 30 cars ki jagah hai.",
                "Booking se pehle visit kar sakte hain?": "Bilkul! Hum site visits encourage karte hain. Aap kisi bhi din subah 10 baje se shaam 7 baje tak aa sakte hain. Kripya pehle is chat ya call se schedule karein.",
                "Payment terms kya hain?": "Booking ke time 50% advance dena hoga date block karne ke liye. Event se 30 din pehle 30% due. Baaki 20% event se 7 din pehle due. UPI, bank transfer, aur cash accept karte hain."
            },
            backToMenu: "Main Menu par Wapas",
            bookNow: "Abhi Book Karein",
            getQuote: "Quote Lein",
            siteVisit: "Site Visit Schedule Karein",
            callUs: "Call Karein"
        }
    };

    // ========================================
    // CHAT STATE
    // ========================================
    let currentStep = 'welcome';
    let leadData = {};
    let flowType = 'lead'; // 'lead', 'catering', 'faq'
    let faqContext = null;

    // ========================================
    // START CHAT FLOW
    // ========================================
    window.startChatFlow = function(language) {
        currentStep = 'welcome';
        leadData = {};
        flowType = 'lead';
        faqContext = null;

        const t = translations[language] || translations.en;

        // Welcome message
        addBotMessage(t.welcome);

        // Show main menu options
        setTimeout(function() {
            showQuickReplies(t.menuOptions);
        }, 500);
    };

    // ========================================
    // PROCESS CHAT FLOW
    // ========================================
    window.processChatFlow = function(text, language) {
        const t = translations[language] || translations.en;

        // Handle FAQ context
        if (faqContext) {
            handleFAQResponse(text, language);
            return;
        }

        // Handle main menu
        if (currentStep === 'welcome') {
            handleMainMenu(text, language);
            return;
        }

        // Handle flow based on current step
        switch (currentStep) {
            case 'event_type':
                leadData.event_type = text;
                currentStep = 'event_date';
                addBotMessage(t.askDate);
                clearQuickReplies();
                break;

            case 'event_date':
                leadData.event_date = text;
                currentStep = 'guests';
                addBotMessage(t.askGuests);
                showQuickReplies(t.guestOptions);
                break;

            case 'guests':
                leadData.guests = text;
                currentStep = 'venue_pref';
                addBotMessage(t.askVenue);
                showQuickReplies(t.venueOptions);
                break;

            case 'venue_pref':
                leadData.venue_pref = text;
                currentStep = 'budget';
                addBotMessage(t.askBudget);
                showQuickReplies(t.budgetOptions);
                break;

            case 'budget':
                leadData.budget = text;
                currentStep = 'name';
                addBotMessage(t.askName);
                clearQuickReplies();
                break;

            case 'name':
                leadData.name = text;
                currentStep = 'whatsapp';
                addBotMessage(t.askWhatsApp);
                break;

            case 'whatsapp':
                leadData.whatsapp = text;

                // If catering flow, ask food questions
                if (flowType === 'catering') {
                    currentStep = 'food_pref';
                    addBotMessage(t.askFoodPref);
                    showQuickReplies(t.foodOptions);
                } else {
                    // Complete lead flow
                    completeLeadFlow(language);
                }
                break;

            case 'food_pref':
                leadData.food_pref = text;
                currentStep = 'per_plate';
                addBotMessage(t.askPerPlate);
                showQuickReplies(t.perPlateOptions);
                break;

            case 'per_plate':
                leadData.per_plate = text;
                currentStep = 'dietary';
                addBotMessage(t.askDietary);
                showQuickReplies(t.dietaryOptions);
                break;

            case 'dietary':
                leadData.dietary = text;
                currentStep = 'cuisine';
                addBotMessage(t.askCuisine);
                showQuickReplies(t.cuisineOptions);
                break;

            case 'cuisine':
                leadData.cuisine = text;
                completeLeadFlow(language);
                break;

            default:
                addBotMessage(t.error);
                showQuickReplies(t.menuOptions);
                currentStep = 'welcome';
        }
    };

    // ========================================
    // HANDLE MAIN MENU
    // ========================================
    function handleMainMenu(text, language) {
        const t = translations[language] || translations.en;
        const lowerText = text.toLowerCase();

        // Detect intent
        if (lowerText.includes('book') || lowerText.includes('venue') || lowerText.includes('enquir') || 
            lowerText.includes('shaadi') || lowerText.includes('event')) {
            startLeadFlow(language);
        } else if (lowerText.includes('package') || lowerText.includes('price') || lowerText.includes('cost') || 
                   lowerText.includes('rate') || lowerText.includes('budget')) {
            addBotMessage("Our packages start from ₹1,80,000. Would you like to see detailed packages or get a custom quote?");
            showQuickReplies([t.getQuote, t.bookNow, t.backToMenu]);
            currentStep = 'welcome';
        } else if (lowerText.includes('cater') || lowerText.includes('food') || lowerText.includes('menu') || 
                   lowerText.includes('khana')) {
            startCateringFlow(language);
        } else if (lowerText.includes('gallery') || lowerText.includes('photo') || lowerText.includes('image')) {
            addBotMessage("You can view our gallery at: " + window.location.origin + "/gallery.html");
            showQuickReplies([t.backToMenu, t.bookNow]);
            currentStep = 'welcome';
        } else if (lowerText.includes('contact') || lowerText.includes('call') || lowerText.includes('phone') || 
                   lowerText.includes('address') || lowerText.includes('location')) {
            addBotMessage("You can reach us at:\n📞 +91 612-345-6789\n📧 info@royalheritagebanquets.com\n📍 Bailey Road, Patna, Bihar");
            showQuickReplies([t.callUs, t.siteVisit, t.backToMenu]);
            currentStep = 'welcome';
        } else if (lowerText.includes('faq') || lowerText.includes('question') || lowerText.includes('help')) {
            startFAQFlow(language);
        } else {
            addBotMessage(t.error);
            showQuickReplies(t.menuOptions);
        }
    }

    // ========================================
    // START LEAD FLOW
    // ========================================
    function startLeadFlow(language) {
        const t = translations[language] || translations.en;
        flowType = 'lead';
        currentStep = 'event_type';
        leadData = {};

        addBotMessage(t.askEventType);
        showQuickReplies(t.eventTypes);
    }

    // ========================================
    // START CATERING FLOW
    // ========================================
    function startCateringFlow(language) {
        const t = translations[language] || translations.en;
        flowType = 'catering';
        currentStep = 'event_type';
        leadData = {};

        addBotMessage("I'd be happy to help you with catering! " + t.askEventType);
        showQuickReplies(t.eventTypes);
    }

    // ========================================
    // START FAQ FLOW
    // ========================================
    function startFAQFlow(language) {
        const t = translations[language] || translations.en;
        faqContext = true;

        addBotMessage(t.faqWelcome);
        showQuickReplies(t.faqOptions.concat([t.backToMenu]));
    }

    // ========================================
    // HANDLE FAQ RESPONSE
    // ========================================
    function handleFAQResponse(text, language) {
        const t = translations[language] || translations.en;
        const lowerText = text.toLowerCase();

        // Check for back to menu
        if (lowerText.includes('back') || lowerText.includes('menu') || lowerText.includes('main')) {
            faqContext = null;
            currentStep = 'welcome';
            addBotMessage(t.welcome);
            showQuickReplies(t.menuOptions);
            return;
        }

        // Find matching FAQ
        let matched = false;
        for (let i = 0; i < t.faqOptions.length; i++) {
            if (lowerText.includes(t.faqOptions[i].toLowerCase().substring(0, 15))) {
                addBotMessage(t.faqAnswers[t.faqOptions[i]]);
                matched = true;
                break;
            }
        }

        if (!matched) {
            // Try keyword matching
            if (lowerText.includes('book') || lowerText.includes('process')) {
                addBotMessage(t.faqAnswers[t.faqOptions[0]]);
            } else if (lowerText.includes('cater') || lowerText.includes('food')) {
                addBotMessage(t.faqAnswers[t.faqOptions[1]]);
            } else if (lowerText.includes('cancel')) {
                addBotMessage(t.faqAnswers[t.faqOptions[2]]);
            } else if (lowerText.includes('park')) {
                addBotMessage(t.faqAnswers[t.faqOptions[3]]);
            } else if (lowerText.includes('visit')) {
                addBotMessage(t.faqAnswers[t.faqOptions[4]]);
            } else if (lowerText.includes('payment') || lowerText.includes('pay')) {
                addBotMessage(t.faqAnswers[t.faqOptions[5]]);
            } else {
                addBotMessage(t.error);
            }
        }

        // Show FAQ options again
        setTimeout(function() {
            showQuickReplies(t.faqOptions.concat([t.backToMenu]));
        }, 500);
    }

    // ========================================
    // COMPLETE LEAD FLOW
    // ========================================
    function completeLeadFlow(language) {
        const t = translations[language] || translations.en;

        // Show typing
        showTyping();

        // Submit lead
        setTimeout(function() {
            hideTyping();

            // Thank you message
            const thankYouMsg = t.thankYou.replace('{name}', leadData.name || 'Guest');
            addBotMessage(thankYouMsg);

            // Submit to backend
            if (window.submitLead) {
                window.submitLead(leadData)
                    .then(function(data) {
                        console.log('Lead submitted:', data);

                        // Redirect to WhatsApp
                        setTimeout(function() {
                            if (window.redirectToWhatsApp) {
                                window.redirectToWhatsApp(leadData);
                            }
                        }, 2000);
                    })
                    .catch(function(err) {
                        console.error('Lead submission failed:', err);
                        // Still redirect to WhatsApp as fallback
                        setTimeout(function() {
                            if (window.redirectToWhatsApp) {
                                window.redirectToWhatsApp(leadData);
                            }
                        }, 2000);
                    });
            } else {
                // Fallback - just redirect to WhatsApp
                setTimeout(function() {
                    if (window.redirectToWhatsApp) {
                        window.redirectToWhatsApp(leadData);
                    }
                }, 2000);
            }

            // Reset
            currentStep = 'welcome';
            leadData = {};
            flowType = 'lead';

            // Show menu after delay
            setTimeout(function() {
                showQuickReplies(t.menuOptions);
            }, 4000);

        }, 1500);
    }

    // ========================================
    // HELPER FUNCTIONS
    // ========================================
    function addBotMessage(text) {
        if (window.addMessage) {
            window.addMessage(text, 'bot');
        }
    }

    function showTyping() {
        if (window.showTyping) {
            window.showTyping();
        }
    }

    function hideTyping() {
        if (window.hideTyping) {
            window.hideTyping();
        }
    }

    function showQuickReplies(replies) {
        if (window.showQuickReplies) {
            window.showQuickReplies(replies);
        }
    }

    function clearQuickReplies() {
        if (window.clearQuickReplies) {
            window.clearQuickReplies();
        }
    }

})();
