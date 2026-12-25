"use client";

import { useState, useEffect, useRef } from "react";
import {
  FaMicrophone,
  FaMicrophoneSlash,
  FaVolumeUp,
  FaVolumeMute,
  FaPaperPlane,
  FaRobot,
  FaUser,
} from "react-icons/fa";

export default function Chatbot() {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeechEnabled, setIsSpeechEnabled] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [dynamicKnowledgeBase, setDynamicKnowledgeBase] = useState([]);
  const [isKnowledgeBaseLoading, setIsKnowledgeBaseLoading] = useState(true);
  const [knowledgeBaseError, setKnowledgeBaseError] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const fetchKnowledgeBase = async () => {
      try {
        const response = await fetch('/api/sheets');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const transformedKnowledgeBase = data.data.map(item => ({
          keywords: item.question.toLowerCase().split(/\s*,\s*|\s+/).filter(Boolean),
          answer: item.answer
        }));
        setDynamicKnowledgeBase(transformedKnowledgeBase);
        setKnowledgeBaseError(null); // Clear any previous errors
      } catch (error) {
        console.error("Failed to fetch knowledge base:", error);
        setKnowledgeBaseError("Failed to load knowledge base. Using limited internal data.");
        // Fallback to a default message if fetching fails
        setDynamicKnowledgeBase([
          {
            keywords: ["hello", "hi"],
            answer: "Hello! I couldn't load my full knowledge base right now, but I can still chat with you. How can I help?"
          }
        ]);
      } finally {
        setIsKnowledgeBaseLoading(false);
      }
    };

    fetchKnowledgeBase();

    // Initialize with welcome message
    setMessages([
      {
        id: 1,
        text: "Hello! I'm Shiraj's AI assistant. You can type or speak to me! 🤖",
        sender: "bot",
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);

    // Initialize speech recognition
    initializeSpeechRecognition();
  }, []);

  useEffect(() => {
    // Scroll to bottom when new messages are added
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const initializeSpeechRecognition = () => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      
      if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript;
          setInputText(transcript);
          setIsListening(false);
          // Auto-send after a short delay
          setTimeout(() => sendMessage(transcript), 500);
        };

        recognition.onerror = (event) => {
          console.error('Speech recognition error:', event.error);
          setIsListening(false);
        };

        recognition.onend = () => {
          setIsListening(false);
        };

        setRecognition(recognition);
        setSpeechSupported(true);
      } else {
        setSpeechSupported(false);
      }
    }
  };

  const toggleListening = () => {
    if (!recognition) return;

    if (isListening) {
      recognition.stop();
      setIsListening(false);
    } else {
      recognition.start();
      setIsListening(true);
    }
  };

  const sendMessage = async (messageText = inputText) => {
    const text = messageText.trim();
    if (!text) return;

    const userMessage = {
      id: Date.now(),
      text: text,
      sender: "user",
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputText("");
    setIsLoading(true);

    // Simulate thinking time and get response
    const response = findBestAnswer(text);
      
    const botMessage = {
      id: Date.now() + 1,
      text: response,
      sender: "bot",
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, botMessage]);
    setIsLoading(false);

    // Speak the response if enabled
    if (isSpeechEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(response);
      utterance.rate = 1.1; // Increased for clearer speech
      utterance.pitch = 1;
      speechSynthesis.speak(utterance);
    }
  };

  const findBestAnswer = (query) => {
    const queryLower = query.toLowerCase();
    const queryWords = queryLower.split(/\s+/).filter(Boolean); // Split query into words

    let bestMatch = null;
    let highestScore = 0;

    for (const entry of dynamicKnowledgeBase) {
      let currentScore = 0;
      const matchedKeywords = new Set(); // To avoid double-counting words

      for (const keyword of entry.keywords) {
        const keywordLower = keyword.toLowerCase();
        
        // Check for exact word matches
        if (queryWords.includes(keywordLower)) {
          currentScore += keywordLower.length * 2; // Higher score for exact word match
          matchedKeywords.add(keywordLower);
        } else if (queryLower.includes(keywordLower)) {
          // Fallback to substring match if not an exact word, but with lower score
          currentScore += keywordLower.length;
          matchedKeywords.add(keywordLower);
        }
      }
      
      if (currentScore > highestScore) {
        highestScore = currentScore;
        bestMatch = entry;
      }
    }

    if (bestMatch && highestScore > 0) {
      return bestMatch.answer;
    }

    const fallbackResponses = [
      "I'm not sure about that. Can you try rephrasing your question?",
      "I'm still learning. Please ask me something else.",
      "I don't have information on that topic at the moment. Is there anything else I can assist you with?",
      "That's an interesting question! I might not have the answer yet. Try a different query."
    ];

    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const toggleSpeech = () => {
    if (isSpeechEnabled && 'speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
    setIsSpeechEnabled(!isSpeechEnabled);
  };

  const clearChat = () => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
    }
    setMessages([
      {
        id: 1,
        text: "Chat cleared! How can I help you? 🤖",
        sender: "bot",
        timestamp: new Date().toLocaleTimeString(),
      },
    ]);
  };

  return (
    <div className="bg-white/95 dark:bg-[#131318]/95 backdrop-blur-md p-4 sm:p-5 h-full flex flex-col">
      {/* Header */}
      <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200/80 dark:border-gray-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa]">
            <FaRobot className="text-lg" />
          </div>
          <div>
            <h2 className="text-base font-bold text-gray-900 dark:text-white leading-tight">
              Shiraj AI Assistant
            </h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              Voice &amp; text portfolio assistant
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={toggleSpeech}
            className={`p-2 rounded-xl border transition-all text-sm ${
              isSpeechEnabled
                ? "bg-[#7c3aed]/15 text-[#7c3aed] dark:text-[#a78bfa] border-[#7c3aed]/40"
                : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-[#7c3aed]/50"
            }`}
            title={isSpeechEnabled ? "Disable voice output" : "Enable voice output"}
            aria-label={isSpeechEnabled ? "Disable voice output" : "Enable voice output"}
          >
            {isSpeechEnabled ? <FaVolumeUp /> : <FaVolumeMute />}
          </button>
          <button
            type="button"
            onClick={clearChat}
            className="p-2 bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-red-50 dark:hover:bg-red-500/15 hover:text-red-600 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-500/40 transition-all text-sm"
            title="Clear chat"
            aria-label="Clear chat"
          >
            🗑️
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto mb-4 space-y-3.5 p-4 bg-gray-50/80 dark:bg-gray-900/50 rounded-xl border border-gray-200/80 dark:border-gray-800">
        {isKnowledgeBaseLoading && (
          <div className="flex justify-center items-center h-full text-sm text-gray-500 dark:text-gray-400 animate-pulse">
            <p>Loading knowledge base...</p>
          </div>
        )}

        {knowledgeBaseError && (
          <div className="flex justify-center items-center p-2.5 bg-red-50 dark:bg-red-500/15 border border-red-200 dark:border-red-500/30 text-red-600 dark:text-red-300 rounded-xl text-xs">
            <p>{knowledgeBaseError}</p>
          </div>
        )}

        {!isKnowledgeBaseLoading && messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.sender === "user" ? "justify-end" : "justify-start"
            } animate-fadeIn`}
          >
            <div
              className={`max-w-[85%] sm:max-w-md px-4 py-3 rounded-2xl ${
                message.sender === "user"
                  ? "bg-gradient-to-r from-[#7c3aed] to-indigo-600 text-white shadow-sm"
                  : "bg-white dark:bg-gray-800/90 text-gray-800 dark:text-gray-100 shadow-sm border border-gray-200/80 dark:border-gray-700/80"
              }`}
            >
              <div className="flex items-start gap-2.5">
                {message.sender === "bot" && (
                  <FaRobot className="text-[#7c3aed] dark:text-[#a78bfa] mt-0.5 flex-shrink-0" />
                )}
                {message.sender === "user" && (
                  <FaUser className="text-purple-200 mt-0.5 flex-shrink-0 text-xs" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm whitespace-pre-line leading-relaxed">{message.text}</p>
                  <p className={`text-[11px] mt-1.5 ${message.sender === "user" ? "text-purple-100/80" : "text-gray-400 dark:text-gray-500"}`}>
                    {message.timestamp}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start animate-fadeIn">
            <div className="bg-white dark:bg-gray-800/90 text-gray-800 dark:text-gray-100 px-4 py-3 rounded-2xl shadow-sm border border-gray-200/80 dark:border-gray-700/80">
              <div className="flex items-center gap-2.5">
                <FaRobot className="text-[#7c3aed] dark:text-[#a78bfa]" />
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-[#7c3aed] rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-[#7c3aed] rounded-full animate-bounce" style={{ animationDelay: "0.1s" }}></div>
                  <div className="w-2 h-2 bg-[#7c3aed] rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2.5">
        <div className="flex-1 relative">
          <input
            ref={inputRef}
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message or use voice..."
            className="w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 rounded-xl text-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#7c3aed] focus:border-transparent"
            disabled={isLoading || isKnowledgeBaseLoading}
          />
        </div>

        {speechSupported && (
          <button
            type="button"
            onClick={toggleListening}
            disabled={isLoading || isKnowledgeBaseLoading}
            className={`p-3 rounded-xl border transition-all ${
              isListening
                ? "bg-red-500 text-white border-red-500 animate-pulse"
                : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-200 dark:border-gray-700 hover:border-[#7c3aed]/50 hover:text-[#7c3aed]"
            } disabled:opacity-50`}
            title={isListening ? "Stop listening" : "Start voice input"}
            aria-label={isListening ? "Stop listening" : "Start voice input"}
          >
            {isListening ? <FaMicrophoneSlash /> : <FaMicrophone />}
          </button>
        )}

        <button
          type="button"
          onClick={() => sendMessage()}
          disabled={!inputText.trim() || isLoading || isKnowledgeBaseLoading}
          className="px-4 py-2.5 bg-gradient-to-r from-[#7c3aed] to-indigo-600 hover:from-indigo-600 hover:to-[#7c3aed] text-white rounded-xl shadow-sm disabled:opacity-50 disabled:cursor-not-allowed transition-all"
          title="Send message"
          aria-label="Send message"
        >
          <FaPaperPlane />
        </button>
      </div>

      {/* Status */}
      <div className="mt-3 text-center">
        <p className="text-gray-500 dark:text-gray-400 text-xs">
          {isListening
            ? "🎤 Listening... Speak now!"
            : !speechSupported
            ? "⚠️ Voice input not supported in this browser"
            : "💬 Type a message or click the microphone to speak"}
        </p>
      </div>
    </div>
  );
}
