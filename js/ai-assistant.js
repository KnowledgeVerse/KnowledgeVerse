/**
 * KV Assistant - Jarvis-like AI Assistant
 * Handles chat interface, commands, and AI interactions
 */

class KVAssistant {
  constructor() {
    this.isOpen = false;
    this.isTyping = false;
    this.commands = {
      "show projects": this.showProjects,
      "open github": this.openGitHub,
      "help me study": this.helpStudy,
      "show education": this.showEducation,
      "open departments": this.openDepartments,
      "future app": this.showFutureApp,
      contact: this.showContact,
    };

    this.init();
  }

  init() {
    this.setupEventListeners();
    this.loadChatHistory();
    this.setupVoiceRecognition();
    this.setupDraggable();
  }

  setupEventListeners() {
    const floatBtn = document.getElementById("ai-float-btn");
    const chatInput = document.getElementById("chat-input");
    const sendBtn = document.getElementById("send-btn");
    const voiceBtn = document.getElementById("voice-btn");
    const closeBtn = document.getElementById("chat-close");

    // Float button click
    floatBtn?.addEventListener("click", () => this.toggleChat());

    // Close button click
    closeBtn?.addEventListener("click", () => this.toggleChat());

    // Send message
    sendBtn?.addEventListener("click", () => this.sendMessage());
    chatInput?.addEventListener("keypress", (e) => {
      if (e.key === "Enter") this.sendMessage();
    });

    // Voice input
    voiceBtn?.addEventListener("click", () => this.toggleVoiceInput());

    // Command buttons
    document.querySelectorAll(".command-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const command = btn.dataset.command;
        this.executeCommand(command);
      });
    });
  }

  toggleChat() {
    const chatContainer = document.querySelector(".chat-container");
    const floatBtn = document.getElementById("ai-float-btn");

    this.isOpen = !this.isOpen;

    if (this.isOpen) {
      chatContainer.classList.add("active");
      floatBtn.classList.add("active");
      document.getElementById("chat-input")?.focus();
    } else {
      chatContainer.classList.remove("active");
      floatBtn.classList.remove("active");
    }
  }

  async sendMessage() {
    const input = document.getElementById("chat-input");
    const message = input.value.trim();

    if (!message || this.isTyping) return;

    // Add user message
    this.addMessage(message, "user");
    input.value = "";

    // Show typing indicator
    this.showTypingIndicator();

    // Process message
    await this.processMessage(message);
  }

  async processMessage(message) {
    const lowerMessage = message.toLowerCase();

    // Check for commands
    for (const [command, action] of Object.entries(this.commands)) {
      if (lowerMessage.includes(command)) {
        await action.call(this);
        this.hideTypingIndicator();
        return;
      }
    }

    // Default AI response
    await this.generateAIResponse(message);
  }

  async generateAIResponse(message) {
    // Simulate AI thinking
    await this.delay(1000 + Math.random() * 1000);

    const responses = {
      greeting:
        "Hello! I'm KV Assistant, your digital companion in the Knowledge Verse. How can I assist you today?",
      education:
        "I can help you with various educational topics. What subject would you like to explore? We have materials for Mathematics, Science, Programming, and more.",
      projects:
        "I can show you our amazing projects! Would you like to see government portals, educational platforms, or personal projects?",
      help: "I'm here to help! You can ask me to show projects, open GitHub, help with studies, or navigate to any section. Try saying 'show projects' or 'help me study science'.",
      default:
        "I'm processing your request. In the meantime, feel free to explore our platform or try one of the suggested commands below.",
    };

    let response;

    if (
      message.toLowerCase().includes("hello") ||
      message.toLowerCase().includes("hi")
    ) {
      response = responses.greeting;
    } else if (
      message.toLowerCase().includes("study") ||
      message.toLowerCase().includes("education")
    ) {
      response = responses.education;
    } else if (message.toLowerCase().includes("project")) {
      response = responses.projects;
    } else if (message.toLowerCase().includes("help")) {
      response = responses.help;
    } else {
      response = responses.default;
    }

    this.addMessage(response, "ai");
    this.hideTypingIndicator();
  }

  addMessage(content, sender) {
    const messagesContainer = document.getElementById("chat-messages");
    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${sender}-message`;

    const avatar =
      sender === "ai"
        ? '<i data-lucide="bot"></i>'
        : '<i data-lucide="user"></i>';
    const senderClass = sender === "ai" ? "ai" : "user";

    messageDiv.innerHTML = `
            <div class="message-avatar">${avatar}</div>
            <div class="message-content">
                <p>${content}</p>
            </div>
        `;

    messagesContainer.appendChild(messageDiv);
    this.scrollToBottom();

    // Reinitialize Lucide icons
    lucide.createIcons();
  }

  showTypingIndicator() {
    this.isTyping = true;
    const messagesContainer = document.getElementById("chat-messages");
    const typingDiv = document.createElement("div");
    typingDiv.className = "message ai-message typing";
    typingDiv.id = "typing-indicator";
    typingDiv.innerHTML = `
            <div class="message-avatar"><i data-lucide="bot"></i></div>
            <div class="message-content">
                <div class="typing-indicator">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        `;
    messagesContainer.appendChild(typingDiv);
    this.scrollToBottom();
    lucide.createIcons();
  }

  hideTypingIndicator() {
    this.isTyping = false;
    const typingDiv = document.getElementById("typing-indicator");
    if (typingDiv) {
      typingDiv.remove();
    }
  }

  scrollToBottom() {
    const messagesContainer = document.getElementById("chat-messages");
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  executeCommand(command) {
    const commandMap = {
      "KV, show my projects": () => this.showProjects(),
      "KV, open GitHub": () => this.openGitHub(),
      "KV, help me study science": () => this.helpStudy("science"),
    };

    const action = commandMap[command];
    if (action) {
      this.addMessage(command, "user");
      this.showTypingIndicator();
      setTimeout(() => action(), 500);
    }
  }

  // Command Actions
  async showProjects() {
    this.addMessage("Taking you to the Projects showcase...", "ai");
    this.hideTypingIndicator();
    await this.delay(500);
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  }

  async openGitHub() {
    this.addMessage("Opening GitHub profile...", "ai");
    this.hideTypingIndicator();
    await this.delay(500);
    window.open("https://github.com/KnowledgeVerse", "_blank");
  }

  async helpStudy(subject = "general") {
    const responses = {
      science:
        "I'll help you with Science! Check out our Science Tutorials section with interactive experiments and comprehensive study materials.",
      math: "Mathematics is fundamental! We have detailed notes covering algebra, calculus, and statistics.",
      programming:
        "Programming is the future! Explore our coding tutorials and project-based learning resources.",
      general:
        "I can help you study various subjects. What would you like to learn? We cover Mathematics, Science, Programming, and Languages.",
    };

    this.addMessage(responses[subject] || responses.general, "ai");
    this.hideTypingIndicator();
    await this.delay(1000);
    document
      .getElementById("education")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  async showEducation() {
    this.addMessage("Taking you to the Education Hub...", "ai");
    this.hideTypingIndicator();
    await this.delay(500);
    document
      .getElementById("education")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  async openDepartments() {
    this.addMessage("Opening Department portals...", "ai");
    this.hideTypingIndicator();
    await this.delay(500);
    document
      .getElementById("departments")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  async showFutureApp() {
    this.addMessage("Showing you our future mobile app plans!", "ai");
    this.hideTypingIndicator();
    await this.delay(500);
    document
      .getElementById("future-app")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  async showContact() {
    this.addMessage("Here's how you can connect with us!", "ai");
    this.hideTypingIndicator();
    await this.delay(500);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  }

  // Voice Recognition
  setupVoiceRecognition() {
    if ("webkitSpeechRecognition" in window) {
      this.recognition = new webkitSpeechRecognition();
      this.recognition.continuous = false;
      this.recognition.interimResults = false;
      this.recognition.lang = "en-US";

      this.recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        document.getElementById("chat-input").value = transcript;
        this.sendMessage();
      };

      this.recognition.onerror = (event) => {
        console.error("Voice recognition error:", event.error);
        this.addMessage(
          "Sorry, I couldn't understand that. Please try again.",
          "ai",
        );
      };
    }
  }

  toggleVoiceInput() {
    if (!this.recognition) {
      this.addMessage("Voice input is not supported in your browser.", "ai");
      return;
    }

    const voiceBtn = document.getElementById("voice-btn");
    if (voiceBtn.classList.contains("listening")) {
      this.recognition.stop();
      voiceBtn.classList.remove("listening");
    } else {
      this.recognition.start();
      voiceBtn.classList.add("listening");
    }
  }

  // Draggable Chat Window
  setupDraggable() {
    const chatContainer = document.querySelector(".chat-container");
    const chatHeader = document.querySelector(".chat-header");

    if (!chatContainer || !chatHeader) return;

    let isDragging = false;
    let offsetX, offsetY;

    chatHeader.addEventListener("mousedown", (e) => {
      // Only allow dragging on desktop/larger screens
      if (window.innerWidth <= 768) return;

      // Prevent dragging when clicking close button
      if (e.target.closest(".chat-close")) return;

      isDragging = true;

      // Switch to fixed positioning if not already
      const style = window.getComputedStyle(chatContainer);
      if (style.position !== "fixed") {
        const rect = chatContainer.getBoundingClientRect();
        chatContainer.style.position = "fixed";
        chatContainer.style.left = `${rect.left}px`;
        chatContainer.style.top = `${rect.top}px`;
        chatContainer.style.width = `${rect.width}px`;
        chatContainer.style.margin = "0";
        chatContainer.style.zIndex = "1000";
      }

      const rect = chatContainer.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
    });

    document.addEventListener("mousemove", (e) => {
      if (!isDragging) return;
      e.preventDefault();
      chatContainer.style.left = `${e.clientX - offsetX}px`;
      chatContainer.style.top = `${e.clientY - offsetY}px`;
    });

    document.addEventListener("mouseup", () => {
      isDragging = false;
    });
  }

  // Utility Methods
  delay(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  loadChatHistory() {
    // Load previous chat history from localStorage
    const history = localStorage.getItem("kv-chat-history");
    if (history) {
      const messages = JSON.parse(history);
      messages.forEach((msg) => this.addMessage(msg.content, msg.sender));
    }
  }

  saveChatHistory() {
    // Save chat history to localStorage
    const messages = Array.from(document.querySelectorAll(".message")).map(
      (msg) => ({
        sender: msg.classList.contains("user-message") ? "user" : "ai",
        content: msg.querySelector(".message-content p").textContent,
      }),
    );
    localStorage.setItem("kv-chat-history", JSON.stringify(messages));
  }
}

// Initialize AI Assistant
document.addEventListener("DOMContentLoaded", () => {
  window.kvAssistant = new KVAssistant();
});

this.commands = {
  "your command": this.yourFunction,
};
