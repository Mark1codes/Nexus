"use client"

import { useState, useEffect, useRef } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { MessageSquare, X, Send } from "lucide-react"

export default function LiveChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! How can we help you today?", sender: "agent", timestamp: new Date() },
  ])
  const [input, setInput] = useState("")
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    if (isOpen) {
      scrollToBottom()
    }
  }, [messages, isOpen])

  const handleSendMessage = () => {
    if (!input.trim()) return

    setMessages((prev) => [
      ...prev,
      { id: prev.length + 1, text: input, sender: "user", timestamp: new Date() }
    ])
    setInput("")

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length + 1,
          text: "Thanks for reaching out! Our team will get back to you shortly.",
          sender: "agent",
          timestamp: new Date(),
        },
      ])
    }, 1200)
  }

  return (
    <>
      {isOpen && (
        <Card className="fixed bottom-20 right-4 w-[calc(100vw-2rem)] sm:w-96 h-[450px] sm:h-[520px] flex flex-col bg-card/95 backdrop-blur-md border border-border/80 shadow-2xl rounded-2xl overflow-hidden animate-scaleIn z-50">
          {/* Header */}
          <div className="bg-secondary/40 border-b border-border/60 p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-accent/10 flex items-center justify-center border border-accent/20 text-accent">
                  <svg
                    viewBox="0 0 40 48"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4.5"
                  >
                    <path
                      d="m7.839 40.783 16.03-28.054L20 6 0 40.783h7.839Zm8.214 0H40L27.99 19.894l-4.02 7.032 3.976 6.914H20.02l-3.967 6.943Z"
                      fill="currentColor"
                      fillRule="evenodd"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-card animate-pulse" />
              </div>
              <div>
                <h3 className="font-semibold text-sm text-foreground leading-tight">Nexus Support</h3>
                <p className="text-[10px] text-muted-foreground">Typically replies in minutes</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="hover:bg-secondary text-muted-foreground hover:text-foreground p-1.5 rounded-lg transition-all duration-200"
              title="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages container */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm shadow-xs ${
                    msg.sender === "user"
                      ? "bg-accent text-white rounded-tr-none font-medium"
                      : "bg-secondary/70 text-foreground border border-border/40 rounded-tl-none"
                  }`}
                >
                  <p className={`leading-relaxed whitespace-pre-wrap ${msg.sender === "user" ? "text-white" : "text-foreground"}`}>{msg.text}</p>
                  <span className={`block text-[9px] mt-1 text-right ${
                    msg.sender === "user" ? "text-white/70" : "text-muted-foreground/75"
                  }`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Input form */}
          <div className="border-t border-border/60 p-3 bg-secondary/20 flex gap-2 items-center">
            <Input
              placeholder="Message Nexus Support..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              className="bg-background/80 border-border/80 focus-visible:ring-1 focus-visible:ring-accent rounded-xl text-sm h-10"
            />
            <Button
              size="icon"
              onClick={handleSendMessage}
              className="h-10 w-10 shrink-0 bg-accent hover:bg-accent/90 text-accent-foreground rounded-xl transition-all duration-200"
              title="Send message"
            >
              <Send className="w-4.5 h-4.5" />
            </Button>
          </div>
        </Card>
      )}

      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-4 right-4 w-14 h-14 bg-accent text-accent-foreground rounded-full shadow-lg hover:shadow-accent/20 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center z-40 border border-accent/20 ${
          isOpen ? "rotate-90" : ""
        }`}
        title={isOpen ? "Close Chat" : "Open Chat"}
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageSquare className="w-6 h-6" />}
      </button>
    </>
  )
}
